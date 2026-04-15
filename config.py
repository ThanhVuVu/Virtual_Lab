# Configuration for experiments
from dataclasses import dataclass
import re
import os

@dataclass
class Experiment:
    id: str
    title: str
    keywords: list
    file: str
    topic: str
    scenario: str
    fullPrompt: str
    description: str

def load_experiments_from_md():
    script_path = os.path.join(os.path.dirname(__file__), 'script.md')
    with open(script_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    experiments = {}
    
    # Find all experiment sections
    experiment_pattern = r'(## Experiment \d+: .+?)(?=(## Experiment \d+:|$))'
    matches = re.findall(experiment_pattern, content, re.DOTALL)
    
    for match in matches:
        section = match[0]
        
        # Extract id and title
        title_match = re.search(r'## Experiment (\d+): (.+)', section)
        if not title_match:
            continue
        exp_id = title_match.group(1)
        title = title_match.group(2).strip()
        
        # Extract topic
        topic_match = re.search(r'\*\*Topic:\*\* (.+)', section)
        topic = topic_match.group(1).strip() if topic_match else ''
        
        # Extract file
        file_match = re.search(r'\*\*File:\*\* `(.+)`', section)
        file = file_match.group(1) if file_match else ''
        
        # Extract keywords
        keywords_match = re.search(r'\*\*Keywords:\*\* (.+)', section)
        if keywords_match:
            keywords_str = keywords_match.group(1)
            keywords = [k.strip() for k in keywords_str.split(',')]
        else:
            keywords = [title.lower(), topic.lower()]
        
        # Extract scenario
        scenario_match = re.search(r'### Scenario\n(.*?)(?=\n---|\n## Experiment|\Z)', section, re.DOTALL)
        scenario = scenario_match.group(1).strip() if scenario_match else ''
        
        # Extract fullPrompt
        prompt_match = re.search(r'### Prompt\n(.*?)\n\*\*Mục tiêu:\*\*', section, re.DOTALL)
        fullPrompt = prompt_match.group(1).strip() if prompt_match else ''
        
        # Generate keywords and description
        description = f'Mô phỏng {title.lower()}'
        
        experiments[exp_id] = Experiment(
            id=exp_id,
            title=title,
            keywords=keywords,
            file=file,
            topic=topic,
            scenario=scenario,
            fullPrompt=fullPrompt,
            description=description
        )
    
    return experiments

EXPERIMENTS = load_experiments_from_md()

def findExperimentByKeywords(input_text):
    """Find matching experiment based on keywords"""
    input_lower = input_text.lower()
    best_match = None
    best_score = 0
    
    for key, exp in EXPERIMENTS.items():
        score = 0
        
        # Check keywords
        for keyword in exp.keywords:
            if keyword in input_lower:
                score += 2
        
        # Check title
        if exp.title.lower() in input_lower:
            score += 3
        
        # Check topic
        if exp.topic.lower() in input_lower:
            score += 3
        
        if score > best_score:
            best_score = score
            best_match = exp
    
    return best_match