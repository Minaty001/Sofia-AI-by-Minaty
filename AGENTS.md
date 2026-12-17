# AGENTS.md

## Repository Structure (Sofia AI Companion — Monorepo)

```
girlfriend/                          # Client edition (Android/Termux + FastAPI)
├── app.py                           # Main FastAPI app (client edition)
├── brain.py                         # Neural core (shared with backend)
├── brain_learner.py                 # Sleep consolidation (shared)
├── conversation_intent.py           # Intent detection (shared)
├── harness/                         # AI pipeline — prompts, evaluator (shared)
├── memory/                          # Memory system — lightweight, vector, structured (shared)
├── emotion/                         # Emotion engine (shared)
├── tests/                           # Client test suite
├── ui/                              # React UI components
├── android/                         # Android app (Termux 7.0+)
├── assets/                          # Static assets (mascots, models)
├── vendor/                          # Vendored JS libraries
├── scripts/                         # Build scripts
├── chibi-mascot-widget/             # Floating chibi mascot widget
├── design-system/                   # Design system
├── react-drop-in/                   # React drop-in integration
├── index.html
├── style.css
├── script.js
├── script.jsx
├── local_ai.js
├── local_tts.js
├── fer_inference.js
├── mascot_3d.js
├── package.json
├── requirements.txt                 # Client Python deps
├── Dockerfile
├── docker-compose.yml
├── termux.sh
├── backend/                         # Datacenter server edition
│   ├── app.py                       # Datacenter FastAPI app (imports shared modules from root)
│   ├── datacenter/                  # Datacenter features — DB, middleware, analytics, admin, threat
│   ├── alembic.ini
│   ├── pyproject.toml
│   ├── render.yaml
│   ├── requirements-dev.txt
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .env.example
│   ├── train_fer.py                 # FER-2013 trainer (imports emotion from root)
│   ├── tests/                       # Datacenter test suite
│   └── sofia-self-learning-brain/
├── .gitignore
├── AGENTS.md
├── README.md
├── LICENSE
└── .env.example                     # Copy to .env for local config
```

## Shared modules (single source of truth in root)
These files exist only in root and are imported by `backend/app.py` via `sys.path`:
- `brain.py`, `brain_learner.py`, `conversation_intent.py`
- `harness/`, `memory/`, `emotion/`

## Test commands
```bash
# Client edition (root)
npm test                           # py_compile + unittest + node checks
npm run lint                       # pyflakes
python3 -m py_compile app.py brain.py conversation_intent.py harness/prompts.py harness/evaluator.py memory/structured_memory.py
python3 -m unittest discover -s tests -p "test_*.py" -v
python3 -c "from brain import Brain, firewall_check, default_state, MODS, R, ACHIEVEMENTS, EMOS; print('Imports OK')"

# Backend edition
cd backend && pip install -r requirements-dev.txt
cd backend && python -m pytest tests/ -v
cd backend && python -m py_compile app.py train_fer.py
```

## Import notes
- `backend/app.py` and `backend/train_fer.py` add the project root to `sys.path` to import shared modules (`brain`, `memory`, `harness`, `emotion`, `conversation_intent`).
- Do not duplicate shared modules into `backend/` — they live in root only.

## Key files
- `memory/structured_memory.py` — Three-layer structured memory (short_term, long_term, episodic) with confidence-scoped persistence
- `harness/prompts.py` — System prompt builder with CONVERSATION INTELLIGENCE rules
- `harness/evaluator.py` — Reply evaluation with emotional detection and factual-question handling
- `backend/datacenter/` — Datacenter features: database, middleware, analytics, admin, threat detection
