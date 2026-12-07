
<script setup>
import { ref } from 'vue'
import axios from 'axios'
import IpCard from '../components/IpCard.vue'

const API_KEY = '21fb2ba1e02894cd5c68f7a9bde73c1f'

const ip = ref('')
const location = ref(null)
const loading = ref(false)
const error = ref('')

const searchIp = async () => {
  loading.value = true
  error.value = ''
  location.value = null

  try {
    const response = await axios.get(
      `https://api.ipstack.com/${ip.value}?access_key=${API_KEY}`
    )

    if (response.data.error) {
      throw new Error(response.data.error.info)
    }

    location.value = response.data
  } catch (err) {
    error.value = 'IP aadressi otsimine ebaõnnestus!'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container">
    <h1 class="title">IP Location Finder</h1>

    <div class="field has-addons">
      <div class="control is-expanded">
        <input
          v-model="ip"
          class="input"
          placeholder="Enter IP address..."
        />
      </div>

      <div class="control">
        <button
          class="button is-primary"
          @click="searchIp"
          :disabled="loading || !ip"
        >
          Search
        </button>
      </div>
    </div>

    <div v-if="loading" class="notification is-info">
      Loading...
    </div>

    <div v-if="error" class="notification is-danger">
      {{ error }}
    </div>

    <IpCard
      v-if="location"
      :location="location"
    />
  </div>
</template>
