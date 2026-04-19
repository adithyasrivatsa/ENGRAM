"""
=============================================================================
ENGRAM — Platform Adapter
=============================================================================
Handles multi-platform tone switching and content formatting.

Each social media platform has its own culture, constraints, and
best practices. This adapter ensures posts are optimized for 
whichever platform the user targets.

Supported Platforms:
    - Twitter/X  : Short, punchy, thread-friendly (280 char limit)
    - LinkedIn   : Professional, insight-driven, longer form
    - Instagram  : Visual-focused, emoji-rich, CTA-driven
    - TikTok     : Casual, trend-aware, Gen-Z friendly

Each platform defines:
    - max_length:      Character limit for posts
    - tone_profile:    Writing style description
    - hashtag_strategy: How many hashtags and how to choose them
    - emoji_density:   How many emojis are appropriate
=============================================================================
"""

import random

# ---------------------------------------------------------------------------
# Platform Configuration Profiles
# ---------------------------------------------------------------------------
# Each profile defines the optimal characteristics for that platform
PLATFORM_PROFILES = {
    "twitter": {
        "name": "Twitter/X",
        "max_length": 280,           # Hard character limit
        "ideal_length": (120, 240),  # Sweet spot range
        "tone": "punchy",            # Short, impactful sentences
        "emoji_density": "low",      # 1-2 emojis max
        "hashtag_count": (2, 4),     # 2-4 hashtags
        "formatting": "inline",     # Hashtags inline or at end
        "features": ["threads", "polls", "spaces"],
        "description": (
            "Twitter rewards brevity and strong opinions. "
            "Use short, punchy sentences. Start with a hook. "
            "Controversial takes and 'hot takes' perform well. "
            "Threads (🧵) are great for longer content."
        )
    },
    "linkedin": {
        "name": "LinkedIn",
        "max_length": 3000,          # LinkedIn supports longer posts
        "ideal_length": (500, 1500), # Sweet spot for LinkedIn
        "tone": "professional",      # Insight-driven, authoritative
        "emoji_density": "moderate",  # 3-5 emojis
        "hashtag_count": (3, 5),     # 3-5 hashtags
        "formatting": "structured",  # Line breaks, bullet points
        "features": ["articles", "polls", "documents"],
        "description": (
            "LinkedIn rewards thought leadership and storytelling. "
            "Start with a hook line, then blank line. "
            "Use short paragraphs (1-2 sentences each). "
            "End with a question to drive comments."
        )
    },
    "instagram": {
        "name": "Instagram",
        "max_length": 2200,          # Caption limit
        "ideal_length": (150, 500),  # Sweet spot for captions
        "tone": "visual",            # Emoji-rich, CTA-driven
        "emoji_density": "high",     # 5-10 emojis
        "hashtag_count": (10, 20),   # Instagram loves hashtags
        "formatting": "caption",     # Caption style with emoji bullets
        "features": ["reels", "stories", "carousels"],
        "description": (
            "Instagram is visual-first. Captions support the image. "
            "Use emoji as bullet points. Include a clear CTA. "
            "Put hashtags in first comment or at end of caption. "
            "Reels get 2x more reach than static posts."
        )
    },
    "tiktok": {
        "name": "TikTok",
        "max_length": 4000,          # Video caption limit
        "ideal_length": (50, 200),   # Short captions for videos
        "tone": "casual",            # Gen-Z friendly, trend-aware
        "emoji_density": "moderate",  # 2-4 emojis
        "hashtag_count": (3, 6),     # Moderate hashtags
        "formatting": "casual",      # Informal, conversational
        "features": ["duets", "stitches", "sounds"],
        "description": (
            "TikTok rewards authentic, casual content. "
            "Hook viewers in the first 3 seconds. "
            "Use trending sounds and hashtags. "
            "Educational content ('Did you know...') performs well."
        )
    }
}

# ---------------------------------------------------------------------------
# Topic-specific hashtag pools
# ---------------------------------------------------------------------------
HASHTAG_POOLS = {
    "ai": ["#AI", "#ArtificialIntelligence", "#MachineLearning", "#DeepLearning",
            "#AITools", "#GenerativeAI", "#LLM", "#FutureOfAI", "#TechInnovation",
            "#AIAgent", "#Automation", "#DataScience", "#NeuralNetworks"],
    "tech": ["#Tech", "#Technology", "#Innovation", "#Digital", "#Software",
             "#Coding", "#Developer", "#StartupLife", "#TechNews", "#Programming"],
    "business": ["#Business", "#Entrepreneur", "#Startup", "#Leadership",
                  "#Growth", "#Strategy", "#Success", "#Founder", "#CEO"],
    "productivity": ["#Productivity", "#Efficiency", "#TimeManagement",
                      "#WorkSmarter", "#LifeHacks", "#GTD", "#Focus"],
    "default": ["#Trending", "#Insights", "#Learning", "#Growth",
                "#Innovation", "#Future", "#Strategy"],
}


class PlatformAdapter:
    """
    =========================================================================
    PlatformAdapter — Optimizes content for specific platforms
    =========================================================================
    
    Usage:
        adapter = PlatformAdapter("twitter")
        
        # Apply platform constraints to a post
        post = adapter.apply_platform_constraints(long_post_text)
        
        # Get platform-appropriate hashtags
        tags = adapter.get_smart_hashtags("AI tools", learned_patterns)
        
        # Get platform info
        print(adapter.get_profile())
    =========================================================================
    """

    def __init__(self, platform: str):
        """
        Initialize the adapter for a specific platform.
        
        Args:
            platform: Platform name (twitter, linkedin, instagram, tiktok)
                      Defaults to twitter if unknown platform is given
        """
        self.platform = platform.lower()
        self.profile = PLATFORM_PROFILES.get(
            self.platform,
            PLATFORM_PROFILES["twitter"]  # Fallback to Twitter
        )

    def apply_platform_constraints(self, post_text: str) -> str:
        """
        Apply platform-specific formatting and length constraints.
        
        - Trims to max length if needed
        - Adjusts tone markers
        - Ensures appropriate emoji density
        
        Args:
            post_text: Raw post text to optimize
            
        Returns:
            Platform-optimized post text
        """
        max_len = self.profile["max_length"]

        if len(post_text) <= max_len:
            # Post fits — no trimming needed
            return post_text

        # Post is too long — intelligently truncate
        # Try to cut at a sentence boundary
        truncated = post_text[:max_len - 3]  # Leave room for "..."

        # Find the last sentence-ending punctuation
        last_period = max(
            truncated.rfind(". "),
            truncated.rfind("! "),
            truncated.rfind("? "),
            truncated.rfind("\n")
        )

        if last_period > max_len * 0.5:
            # Cut at sentence boundary if it's past the midpoint
            truncated = truncated[:last_period + 1]
        else:
            # Otherwise just add ellipsis
            truncated = truncated.rstrip() + "..."

        return truncated

    def get_basic_hashtags(self, topic: str) -> list:
        """
        Get basic/generic hashtags for a topic.
        Used in NOVICE stage when we don't know what works yet.
        
        Args:
            topic: Post topic
            
        Returns:
            List of 2-4 generic hashtags
        """
        hashtags = self._find_topic_hashtags(topic)
        count_min, count_max = self.profile["hashtag_count"]
        count = min(random.randint(count_min, count_max), len(hashtags))
        return random.sample(hashtags, count)

    def get_smart_hashtags(self, topic: str, patterns: dict) -> list:
        """
        Get smarter hashtags based on early learning patterns.
        Used in LEARNING stage.
        
        Args:
            topic: Post topic
            patterns: Learned patterns from memory
            
        Returns:
            List of optimized hashtags
        """
        hashtags = self._find_topic_hashtags(topic)

        # Add best-performing topic hashtags if we have them
        best_topics = patterns.get("best_topics", [])
        for bt in best_topics[:2]:
            topic_tags = self._find_topic_hashtags(bt)
            hashtags.extend(topic_tags[:2])

        # Remove duplicates while preserving order
        seen = set()
        unique = []
        for tag in hashtags:
            if tag.lower() not in seen:
                seen.add(tag.lower())
                unique.append(tag)

        count = min(patterns.get("best_hashtag_count", 4), len(unique))
        return unique[:count]

    def get_optimized_hashtags(self, topic: str, patterns: dict) -> list:
        """
        Get fully optimized hashtags.
        Used in OPTIMIZED stage with strong pattern data.
        """
        base_tags = self.get_smart_hashtags(topic, patterns)

        # Add platform-specific power hashtags
        platform_power_tags = {
            "twitter": ["#Thread", "#MustRead"],
            "linkedin": ["#ThoughtLeadership", "#ProfessionalDevelopment"],
            "instagram": ["#InstaInsights", "#LearnOnIG"],
            "tiktok": ["#LearnOnTikTok", "#TikTokTips"],
        }
        power = platform_power_tags.get(self.platform, [])

        all_tags = base_tags + power
        count_min, count_max = self.profile["hashtag_count"]
        return all_tags[:count_max]

    def get_expert_hashtags(self, topic: str, patterns: dict) -> list:
        """
        Expert-level hashtag strategy.
        Combines topic relevance, trending awareness, and platform optimization.
        """
        optimized = self.get_optimized_hashtags(topic, patterns)

        # Add branded hashtag
        optimized.insert(0, "#ENGRAM")

        count_min, count_max = self.profile["hashtag_count"]
        return optimized[:count_max + 1]  # Allow 1 extra for branded tag

    def get_profile(self) -> dict:
        """Return the full platform profile for display in the UI."""
        return {
            "platform": self.platform,
            "name": self.profile["name"],
            "max_length": self.profile["max_length"],
            "tone": self.profile["tone"],
            "hashtag_range": self.profile["hashtag_count"],
            "description": self.profile["description"]
        }

    def _find_topic_hashtags(self, topic: str) -> list:
        """
        Find relevant hashtags from our pools based on topic keywords.
        Falls back to default pool if no match found.
        """
        topic_lower = topic.lower()
        matched_tags = []

        # Search through all hashtag pools for matching keywords
        for pool_key, tags in HASHTAG_POOLS.items():
            if pool_key in topic_lower:
                matched_tags.extend(tags)

        # Always add some from default pool
        matched_tags.extend(HASHTAG_POOLS["default"])

        # If no specific matches, use default pool
        if len(matched_tags) <= len(HASHTAG_POOLS["default"]):
            # Add a topic-derived hashtag
            topic_tag = "#" + topic.replace(" ", "").title()
            matched_tags.insert(0, topic_tag)

        return matched_tags
