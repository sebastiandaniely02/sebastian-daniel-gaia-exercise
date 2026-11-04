import requests
import streamlit as st

API_URL = "http://localhost:8000/analyze-image"

st.set_page_config(page_title="Food Nutrition Analyzer", page_icon="🍱", layout="wide")

st.title("🍱 Food Nutrition Analyzer")
st.caption("Upload a photo of your meal and get an AI nutritional breakdown.")

col1, col2 = st.columns(2)

with col1:
    uploaded_file = st.file_uploader("Upload your food image", type=["jpg", "jpeg", "png"])
    analyze_clicked = st.button("Analyze", type="primary", disabled=uploaded_file is None)

with col2:
    if uploaded_file is not None:
        st.image(uploaded_file, caption="Image Preview", use_container_width=True)
    else:
        st.info("Image preview will appear here.")

if analyze_clicked and uploaded_file is not None:
    files = {"file": (uploaded_file.name, uploaded_file.getvalue(), uploaded_file.type)}

    with st.spinner("Analyzing your meal..."):
        try:
            response = requests.post(API_URL, files=files, timeout=120)
        except requests.exceptions.ConnectionError:
            st.error("Cannot connect to the backend. Is FastAPI running on port 8000?")
            st.stop()

    if response.status_code == 200:
        st.subheader("Analysis Result")
        st.markdown(response.json()["analysis"])
    else:
        st.error(f"Error {response.status_code}: {response.json().get('detail', 'Unknown error')}")