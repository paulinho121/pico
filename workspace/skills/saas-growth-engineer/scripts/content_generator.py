import sys
import json
import random

def generate_social_plan(saas_name, niche, tone="Aggressive Growth"):
    """Generates a sample social media plan for a SaaS."""
    templates = [
        "Reel Idea: Show the problem of {niche}. Then show {saas_name} solving it in 5 seconds. Text: 'Stop doing this manually.'",
        "Carousel Title: 5 Reasons why {niche} will fail without automation in 2026. (Feature {saas_name} on slide 4).",
        "Story Hook: 'Wait until you see how much time our new feature saves...' Add a poll: 'Want the beta link?'",
        "Meme Idea: 'Me after discovering {saas_name} exist' vs 'Me before'. Use a viral reaction clip.",
        "Educational Post: Highlighting the cost of NOT using {saas_name} (Lost revenue/productivity)."
    ]
    
    plan = random.sample(templates, 3)
    return {
        "saas": saas_name,
        "niche": niche,
        "tone": tone,
        "scheduled_posts": plan
    }

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: content_generator.py <SaaS Name> <Niche>")
        sys.exit(1)
        
    saas = sys.argv[1]
    segment = sys.argv[2]
    
    plan_out = generate_social_plan(saas, segment)
    print(json.dumps(plan_out, indent=2))
