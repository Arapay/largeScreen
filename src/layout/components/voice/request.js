import axios from 'axios';
const { VITE_APP_VOICE_RECOGNITION_URL } = import.meta.env;
const VOICE_RECOGNITION_URL = VITE_APP_VOICE_RECOGNITION_URL;

export function uploadAudio(audioBlob) {
  const formData = new FormData();
  formData.append('audio', audioBlob);
  return axios.post(VOICE_RECOGNITION_URL + '/upload-audio', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

export function audioToText(path, count) {
  const pathData = { audioPath: path, count };

  return axios.post(VOICE_RECOGNITION_URL + '/audio_to_text', pathData, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
export function textToAudio(counts) {
  const count = { count: counts };
  return axios.post(VOICE_RECOGNITION_URL + '/text_to_audio', count, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
