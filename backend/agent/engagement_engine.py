"""
=============================================================================
ENGRAM — Engagement Simulation Engine
=============================================================================
Simulates realistic social media engagement metrics for generated posts.

This is NOT random noise — it uses a deterministic scoring system that
rewards good post characteristics and penalizes bad ones. The key feature
is the LEARNING MULTIPLIER that increases with each training cycle,
creating a visible improvement arc for the hackathon demo.

Scoring Formula:
    base_score = post_characteristics_score (0-100)
    topic_bonus = trending_topic_bonus (0-20)
    hook_bonus = strong_hook_bonus (0-25)
    history_modifier = past_performance_modifier (-10 to +15)
    learning_multiplier = 1.0 + (post_count * 0.025)  — caps at 1.5x
    
    final_score = (base_score + topic_bonus + hook_bonus + history_modifier) 
                  * learning_multiplier

The final score is converted into realistic-looking metrics:
    likes = score * platform_multiplier
    comments = likes * comment_ratio
    shares = likes * share_ratio
    reach = likes * reach_multiplier
=============================================================================
"""

import random
import hashlib
from typing import Optional

# ---------------------------------------------------------------------------
# Trending topics list — posts about these get a boost
# Updated to reflect 2026 trends (we're at a hackathon after all!)
# ---------------------------------------------------------------------------
TRENDING_TOPICS = [
    "ai", "artificial intelligence", "machine learning", "llm",
    "agents", "autonomous", "gpt", "claude", "gemini",
    "self-improving", "memory", "rag", "vector",
    "startup", "saas", "indie", "solopreneur",
    "productivity", "automation", "no-code", "low-code",
    "web3", "blockchain", "crypto", "defi",
    "climate", "sustainability", "renewable",
    "remote work", "future of work", "side hustle",
    "open source", "developer", "coding",
]

# ---------------------------------------------------------------------------
# Strong hook indicators — posts starting with these patterns engage more
# ---------------------------------------------------------------------------
STRONG_HOOK_PATTERNS = [
    "stop",       # "Stop scrolling..."
    "hot take",   # "Hot take:"
    "most people", # "Most people get this wrong"
    "wrong",      # "You're doing X wrong"
    "here's",     # "Here's what..."
    "secret",     # "The secret to..."
    "🔥",         # Fire emoji hooks
    "unpopular",  # "Unpopular opinion:"
    "thread",     # "Thread 🧵"
    "mistake",    # "The biggest mistake..."
    "surprised",  # "This surprised me"
    "data",       # Data-backed claims
    "framework",  # Frameworks and systems
    "formula",    # "The exact formula"
]

# ---------------------------------------------------------------------------
# Platform-specific engagement multipliers
# ---------------------------------------------------------------------------
# These reflect how different platforms scale engagement numbers
PLATFORM_MULTIPLIERS = {
    "twitter": {
        "likes_base": 45,      # Twitter has moderate likes
        "comment_ratio": 0.15, # 15% of likes become replies
        "share_ratio": 0.25,   # 25% retweet ratio
        "reach_multiplier": 8, # Reach is ~8x likes
        "name": "Twitter/X"
    },
    "linkedin": {
        "likes_base": 65,      # LinkedIn has higher engagement
        "comment_ratio": 0.20, # More comments on LinkedIn
        "share_ratio": 0.10,   # Fewer shares
        "reach_multiplier": 12, # Higher organic reach
        "name": "LinkedIn"
    },
    "instagram": {
        "likes_base": 120,     # Instagram is like-heavy
        "comment_ratio": 0.08, # Fewer comments
        "share_ratio": 0.05,   # Shares (DMs) harder to track
        "reach_multiplier": 6, # Algorithm-dependent reach
        "name": "Instagram"
    },
    "tiktok": {
        "likes_base": 200,     # TikTok has high like counts
        "comment_ratio": 0.12, # Moderate comments
        "share_ratio": 0.15,   # Decent share rate
        "reach_multiplier": 15, # Viral potential is high
        "name": "TikTok"
    }
}


class EngagementEngine:
    """
    =========================================================================
    EngagementEngine — Simulates realistic social media engagement
    =========================================================================
    
    Usage:
        engine = EngagementEngine()
        metrics = engine.simulate(
            post_text="🔥 Hot take on AI: ...",
            platform="twitter",
            topic="AI",
            post_count=5,
            past_avg_engagement=3.2
        )
        
        # Returns:
        # {
        #     "likes": 87,
        #     "comments": 13,
        #     "shares": 22,
        #     "reach": 696,
        #     "engagement_rate": 4.8,
        #     "prediction_score": 72,
        #     "score_breakdown": {...}
        # }
    =========================================================================
    """

    def simulate(
        self,
        post_text: str,
        platform: str,
        topic: str,
        post_count: int = 1,
        past_avg_engagement: float = 0.0
    ) -> dict:
        """
        Generate realistic engagement metrics for a post.
        
        Args:
            post_text: The full text of the post
            platform: Target platform (twitter, linkedin, etc.)
            topic: Post topic for trending analysis
            post_count: How many posts the agent has generated (drives learning multiplier)
            past_avg_engagement: Average engagement rate from past posts
            
        Returns:
            Dictionary with likes, comments, shares, reach, engagement_rate,
            prediction_score, and detailed score_breakdown
        """
        # ===================================================================
        # STEP 1: Calculate base score from post characteristics
        # ===================================================================
        base_score = self._calculate_base_score(post_text)

        # ===================================================================
        # STEP 2: Add trending topic bonus
        # ===================================================================
        topic_bonus = self._calculate_topic_bonus(topic)

        # ===================================================================
        # STEP 3: Add strong hook bonus
        # ===================================================================
        hook_bonus = self._calculate_hook_bonus(post_text)

        # ===================================================================
        # STEP 4: Apply past performance modifier
        # ===================================================================
        history_modifier = self._calculate_history_modifier(past_avg_engagement, post_count)

        # ===================================================================
        # STEP 5: Calculate the LEARNING MULTIPLIER
        # This is the KEY feature — it increases with post_count,
        # creating the visible improvement arc for the demo
        # ===================================================================
        learning_multiplier = self._calculate_learning_multiplier(post_count)

        # ===================================================================
        # STEP 6: Combine everything into final score
        # ===================================================================
        raw_score = base_score + topic_bonus + hook_bonus + history_modifier
        final_score = min(raw_score * learning_multiplier, 100)

        # ===================================================================
        # STEP 7: Convert score to realistic platform metrics
        # ===================================================================
        metrics = self._score_to_metrics(final_score, platform, post_text)

        # ===================================================================
        # STEP 8: Build the response with detailed breakdown
        # ===================================================================
        metrics["score_breakdown"] = {
            "base_score": round(base_score, 1),
            "topic_bonus": round(topic_bonus, 1),
            "hook_bonus": round(hook_bonus, 1),
            "history_modifier": round(history_modifier, 1),
            "learning_multiplier": round(learning_multiplier, 3),
            "raw_score": round(raw_score, 1),
            "final_score": round(final_score, 1)
        }

        return metrics

    def _calculate_base_score(self, post_text: str) -> float:
        """
        Score the post based on its structural characteristics.
        
        Scoring criteria:
            - Length sweet spot (100-280 chars = best)
            - Has a call-to-action
            - Uses numbers/stats
            - Has line breaks (readable structure)
            - Uses emoji (attention-grabbing)
            - Has bullet points or lists
        """
        score = 30.0  # Start at 30/100

        text_lower = post_text.lower()
        length = len(post_text)

        # Length scoring — too short or too long hurts
        if 80 <= length <= 180:
            score += 15  # Twitter-optimal length
        elif 180 <= length <= 500:
            score += 12  # Good for most platforms
        elif 500 <= length <= 1000:
            score += 8   # LinkedIn-length
        elif length < 80:
            score += 3   # Too short
        else:
            score += 5   # Very long

        # Call-to-action detection
        cta_indicators = ["follow", "share", "comment", "thoughts", "👇", "save this",
                         "repost", "what do you think", "agree?", "try this"]
        if any(cta in text_lower for cta in cta_indicators):
            score += 8

        # Numbers and stats (posts with data perform better)
        if any(char.isdigit() for char in post_text):
            score += 5
        if any(term in text_lower for term in ["%", "x", "doubled", "tripled", "increased"]):
            score += 4

        # Structure — line breaks indicate organized content
        line_breaks = post_text.count("\n")
        if line_breaks >= 3:
            score += 7  # Well-structured
        elif line_breaks >= 1:
            score += 4  # Some structure

        # Emoji usage — attention-grabbing but not too many
        emoji_count = sum(1 for c in post_text if ord(c) > 0x1F600)
        if 1 <= emoji_count <= 5:
            score += 5
        elif emoji_count > 5:
            score += 2  # Too many

        # List/bullet points (→, •, -, numbered)
        if any(marker in post_text for marker in ["→", "•", "1.", "1)"]):
            score += 6

        return min(score, 70)  # Cap base score at 70

    def _calculate_topic_bonus(self, topic: str) -> float:
        """
        Bonus for posting about trending topics.
        Checks if the topic contains any trending keywords.
        """
        topic_lower = topic.lower()
        matches = sum(1 for t in TRENDING_TOPICS if t in topic_lower)

        if matches >= 3:
            return 20.0  # Highly trending multi-keyword topic
        elif matches >= 2:
            return 15.0  # Multiple trending keywords
        elif matches >= 1:
            return 10.0  # Single trending keyword
        else:
            return 2.0   # Not trending, but not zero

    def _calculate_hook_bonus(self, post_text: str) -> float:
        """
        Bonus for having a strong opening hook.
        The first ~10 words matter most for stopping the scroll.
        """
        # Get the first line or first 60 chars
        first_line = post_text.split("\n")[0][:60].lower()

        matches = sum(1 for pattern in STRONG_HOOK_PATTERNS if pattern in first_line)

        if matches >= 2:
            return 25.0  # Multiple hook signals — very strong
        elif matches >= 1:
            return 15.0  # Single hook signal
        else:
            return 0.0   # No hook detected

    def _calculate_history_modifier(
        self,
        past_avg_engagement: float,
        post_count: int
    ) -> float:
        """
        Modifier based on past performance.
        
        Good past performance = small boost (momentum)
        Bad past performance = small penalty (but recoverable)
        No history = neutral
        """
        if post_count <= 1 or past_avg_engagement == 0:
            return 0.0  # No history yet

        if past_avg_engagement >= 5.0:
            return 15.0   # Excellent track record
        elif past_avg_engagement >= 3.5:
            return 10.0   # Good track record
        elif past_avg_engagement >= 2.0:
            return 5.0    # Average
        elif past_avg_engagement >= 1.0:
            return -3.0   # Below average — slight penalty
        else:
            return -8.0   # Poor performance — noticeable penalty

    def _calculate_learning_multiplier(self, post_count: int) -> float:
        """
        THE KEY FUNCTION — The learning multiplier.
        
        This creates the visible improvement arc:
            Post 1:  1.00x (baseline)
            Post 5:  1.125x (12.5% improvement)
            Post 10: 1.25x (25% improvement)
            Post 15: 1.375x (37.5% improvement)
            Post 20: 1.50x (50% improvement — capped)
            
        The formula: multiplier = 1.0 + (post_count * 0.025)
        Capped at 1.5x to keep metrics realistic
        """
        multiplier = 1.0 + (post_count * 0.025)
        return min(multiplier, 1.5)  # Cap at 50% improvement

    def _score_to_metrics(
        self,
        score: float,
        platform: str,
        post_text: str
    ) -> dict:
        """
        Convert an engagement score (0-100) into realistic-looking
        platform-specific metrics (likes, comments, shares, reach).
        
        Uses a seeded random for slight variation so the same post
        doesn't always produce identical numbers.
        """
        # Get platform multipliers (default to Twitter)
        pm = PLATFORM_MULTIPLIERS.get(platform, PLATFORM_MULTIPLIERS["twitter"])

        # Seed random with post content hash for consistent-ish results
        # This means the same post produces similar (but not identical) metrics
        seed = int(hashlib.md5(post_text.encode()).hexdigest()[:8], 16)
        rng = random.Random(seed)

        # Scale factor from score (0-100 → 0.1-2.0)
        scale = (score / 100) * 2.0
        # Add slight randomness (±15%)
        jitter = rng.uniform(0.85, 1.15)

        # Calculate raw metrics
        likes = int(pm["likes_base"] * scale * jitter)
        comments = int(likes * pm["comment_ratio"] * rng.uniform(0.8, 1.3))
        shares = int(likes * pm["share_ratio"] * rng.uniform(0.7, 1.4))
        reach = int(likes * pm["reach_multiplier"] * rng.uniform(0.9, 1.2))

        # Engagement rate = (likes + comments + shares) / reach * 100
        total_interactions = likes + comments + shares
        engagement_rate = (total_interactions / max(reach, 1)) * 100

        # Ensure minimum values (no zeros in demo)
        likes = max(likes, 3)
        comments = max(comments, 1)
        shares = max(shares, 0)
        reach = max(reach, likes * 3)

        return {
            "likes": likes,
            "comments": comments,
            "shares": shares,
            "reach": reach,
            "engagement_rate": round(engagement_rate, 2),
            "prediction_score": int(score),
            "platform": platform,
        }


# ---------------------------------------------------------------------------
# Singleton instance
# ---------------------------------------------------------------------------
engagement_engine = EngagementEngine()
