"""
Brain package - Neural Core for Sofia AI Companion.
Re-exports from brain module for compatibility.
"""
import importlib.util
import os

# Load the brain module (brain.py) directly
_brain_path = os.path.join(os.path.dirname(__file__), "..", "brain.py")
_spec = importlib.util.spec_from_file_location("_brain_main", _brain_path)
_brain_module = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_brain_module)

# Re-export everything from brain module
Brain = _brain_module.Brain
firewall_check = _brain_module.firewall_check
default_state = _brain_module.default_state
update_emos = _brain_module.update_emos
add_xp = _brain_module.add_xp
check_streak = _brain_module.check_streak
check_achievements = _brain_module.check_achievements
add_memory = _brain_module.add_memory
VERSION = _brain_module.VERSION
MODS = _brain_module.MODS
EMOS = _brain_module.EMOS
ACHIEVEMENTS = _brain_module.ACHIEVEMENTS
AFF_LEVELS = _brain_module.AFF_LEVELS
resolve_mod_key = _brain_module.resolve_mod_key
UserProfiler = _brain_module.UserProfiler
atomic_write_json = _brain_module.atomic_write_json
default_companion_profile = _brain_module.default_companion_profile
load_companion_profile = _brain_module.load_companion_profile
save_companion_profile = _brain_module.save_companion_profile

# R is now in hinglish.py - re-export from there
from .hinglish import (
    DELHI_TZ_NAME,
    delhi_now,
    delhi_routine,
    delhi_time_context,
    RESPONSE_TEMPLATES as R,
    BOYFRIEND_TEMPLATES,
    fix_hinglish_gender,
    detect_register,
    get_time_greeting,
    get_stage_vocab,
    select_response,
    is_hinglish as hinglish_detect,
    estimate_hinglish_ratio,
    FEM_TO_MASC_VERBS,
    MASC_TO_FEM_VERBS,
    RESPONSE_TEMPLATES,
    BOYFRIEND_TEMPLATES,
    SLANG_DICT,
    REGIONAL_FLAVORS,
    TIME_GREETINGS,
    STAGE_VOCAB,
    fill_slots,
    inject_hinglish_particles,
    get_slang_meaning,
    is_hinglish,
)

__all__ = [
    # from brain module
    "Brain",
    "firewall_check",
    "default_state",
    "update_emos",
    "add_xp",
    "check_streak",
    "check_achievements",
    "add_memory",
    "VERSION",
    "MODS",
    "R",
    "EMOS",
    "ACHIEVEMENTS",
    "AFF_LEVELS",
    "resolve_mod_key",
    "UserProfiler",
    "atomic_write_json",
    "default_companion_profile",
    "load_companion_profile",
    "save_companion_profile",
    # from brain.hinglish
    "DELHI_TZ_NAME",
    "delhi_now",
    "delhi_routine",
    "delhi_time_context",
    "fix_hinglish_gender",
    "detect_register",
    "get_time_greeting",
    "get_stage_vocab",
    "select_response",
    "hinglish_detect",
    "estimate_hinglish_ratio",
    "FEM_TO_MASC_VERBS",
    "MASC_TO_FEM_VERBS",
    "RESPONSE_TEMPLATES",
    "BOYFRIEND_TEMPLATES",
    "SLANG_DICT",
    "REGIONAL_FLAVORS",
    "TIME_GREETINGS",
    "STAGE_VOCAB",
    "fill_slots",
    "inject_hinglish_particles",
    "get_slang_meaning",
    "is_hinglish",
]