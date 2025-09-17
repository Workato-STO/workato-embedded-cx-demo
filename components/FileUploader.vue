<template>
    <div class="upload-container">
      <h2>Submit File Metadata</h2>
  
      <input
        v-model="filename"
        type="text"
        placeholder="Enter file name"
        class="input"
      />
  
      <input
        v-model="fileUrl"
        type="text"
        placeholder="Enter file URL"
        class="input"
      />
  
      <button @click="submitMetadata" class="upload-btn">
        Upload File Metadata
      </button>
  
      <p v-if="statusMessage" class="status">{{ statusMessage }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const filename = ref('')
  const fileUrl = ref('')
  const statusMessage = ref('')
  
  const submitMetadata = async () => {
    if (!filename.value || !fileUrl.value) {
      statusMessage.value = '❌ Please enter both file name and URL.'
      return
    }
  
    const payload = {
      id: '740b0f2b-2315-4c8e-a554-376950f20664', // Can be dynamic if needed
      target_type: 'ContentEntry',
      target_id: 'eb329f53-1715-4a25-bee0-8277b2617f63',
      filename: filename.value,
      url: fileUrl.value,
      created_at: '2025-01-02T19:36:19.522420-08:00',
      updated_at: '2025-01-02T19:36:19.522420-08:00'
    }
  
    try {
      statusMessage.value = '📡 Sending request...'
  
      const response = await fetch(
        'https://apim.workato.com/wilsonc417/theforem-api-v1/file',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-token': 'test'
          },
          body: JSON.stringify(payload)
        }
      )
  
      if (!response.ok) throw new Error('Upload failed')
      statusMessage.value = '✅ File metadata uploaded successfully!'
    } catch (err) {
      console.error(err)
      statusMessage.value = '❌ Upload failed. Check console.'
    }
  }
  </script>
  
  <style scoped>
  .upload-container {
    margin-top: 2rem;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }
  
  h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    text-align: center;
    color: #1f2937;
  }
  
  .input {
    width: 100%;
    padding: 0.75rem 1rem;
    margin-bottom: 1rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    font-size: 1rem;
  }
  
  .upload-btn {
    width: 100%;
    background-color: #3b82f6;
    color: white;
    padding: 0.75rem;
    font-weight: bold;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background 0.3s ease;
  }
  
  .upload-btn:hover {
    background-color: #2563eb;
  }
  
  .status {
    margin-top: 1rem;
    text-align: center;
    color: #4b5563;
  }
  </style>
  