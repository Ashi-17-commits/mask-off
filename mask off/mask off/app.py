import html
import streamlit as st
import os
from services.gemini_service import get_emotional_response
from services.voice_service import generate_speech, cleanup_audio_file

# Page config
st.set_page_config(
    page_title="Mask Off - Emotional Expression",
    page_icon="🎭",
    layout="centered"
)

# Custom CSS for calming colors and card styling
st.markdown("""
<style>
    [data-testid="stChatMessage"] {
        background: linear-gradient(135deg, #e8f4f8 0%, #f0e8f8 100%);
    }
    .card-container {
        background: linear-gradient(135deg, #f8f9fb 0%, #f0f8f9 100%);
        border-left: 4px solid #7c9fb8;
        padding: 16px;
        border-radius: 8px;
        margin: 12px 0;
    }
    .card-title {
        color: #4a6fa5;
        font-weight: 600;
        margin-bottom: 8px;
    }
    .card-content {
        color: #2c3e50;
        line-height: 1.6;
    }
    .stButton > button {
        background: linear-gradient(135deg, #7c9fb8 0%, #5a7a95 100%);
        border-radius: 8px;
        border: none;
    }
    .hear-support-btn {
        background: linear-gradient(135deg, #6b9fb0 0%, #4a7a92 100%) !important;
        padding: 12px 24px !important;
        font-weight: 600 !important;
    }
</style>
""", unsafe_allow_html=True)

st.title("🎭 Mask Off")
st.write("Express yourself. We hear you.")

MAX_INPUT_LENGTH = 1000

# Session state initialisation
if "current_audio_file" not in st.session_state:
    st.session_state.current_audio_file = None
if "feeling_input" not in st.session_state:
    st.session_state.feeling_input = ""

# Main input area
st.write("---")
st.write("**What's on your mind?**")
st.caption("💝 Your feelings are valid. Share freely—no judgment, just understanding.")

user_feeling = st.text_area(
    "Share your feeling (be honest, be real):",
    value=st.session_state.feeling_input,
    placeholder="I'm feeling overwhelmed... I'm anxious about... I'm struggling with...",
    height=100,
    label_visibility="collapsed",
    max_chars=MAX_INPUT_LENGTH,
)

char_count = len(user_feeling)
st.caption(f"{char_count}/{MAX_INPUT_LENGTH} characters")

col1, col2 = st.columns(2)

with col1:
    submit_button = st.button("💭 Process Feeling", use_container_width=True)

with col2:
    clear_button = st.button("🔄 Clear", use_container_width=True)

# Clear handler — clean up audio and reset text
if clear_button:
    if st.session_state.current_audio_file:
        cleanup_audio_file(st.session_state.current_audio_file)
        st.session_state.current_audio_file = None
    st.session_state.feeling_input = ""
    st.rerun()

def safe_html(text: str) -> str:
    """Escape user-facing content before injecting into HTML."""
    return html.escape(str(text))

def render_card(title: str, content: str) -> None:
    st.markdown(
        f"""
        <div class="card-container">
            <div class="card-title">{title}</div>
            <div class="card-content">{safe_html(content)}</div>
        </div>
        """,
        unsafe_allow_html=True,
    )

# Process user input
if submit_button and user_feeling.strip():
    # Cache key: avoid re-generating audio for the same input
    input_key = user_feeling.strip()

    with st.spinner("Processing your feeling..."):
        response = get_emotional_response(input_key)

    if response.get("success"):
        st.write("---")
        st.write("### 💚 Your Response")

        render_card("💬 Validation", response["validation"])
        render_card("✨ Metaphor", response["metaphor"])
        render_card("🌬️ Grounding Suggestion", response["grounding"])
        render_card("💌 Share with Someone", response["message"])
        st.caption("Copy and send this to someone you trust")

        st.write("---")
        st.write("### 🎧 Hear Support")

        audio_text = (
            f"{response['validation']} "
            f"{response['metaphor']} "
            f"{response['grounding']}"
        )

        # Clean up previous audio before generating a new one
        if st.session_state.current_audio_file:
            cleanup_audio_file(st.session_state.current_audio_file)
            st.session_state.current_audio_file = None

        with st.spinner("Generating audio..."):
            audio_file = generate_speech(audio_text)

        if audio_file:
            st.audio(audio_file, format="audio/mp3")
            st.session_state.current_audio_file = audio_file

            col_audio1, col_audio2 = st.columns([3, 1])
            with col_audio1:
                st.success("✅ Listen to your response anytime you need support")
            with col_audio2:
                st.caption("Healing starts here")
        else:
            st.warning("⚠️ Could not generate audio. Check your ElevenLabs API key.")

    else:
        st.error(f"❌ Error: {response.get('error', 'Unknown error')}")

elif submit_button and not user_feeling.strip():
    st.warning("Please share your feeling first 💭")

# Footer
st.write("---")
st.caption("🎭 Mask Off - A safe space where you can be entirely yourself. Your feelings matter. You matter. 💙")