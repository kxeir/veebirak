<script setup>
defineProps({
  location: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="card">
    <div class="card-content">
      <h2 class="title is-4">
        {{ location.ip }}
      </h2>

      <p><strong>Country:</strong> {{ location.country_name }}</p>
      <p><strong>City:</strong> {{ location.city }}</p>
      <p><strong>Region:</strong> {{ location.region_name }}</p>
      <p><strong>Zip:</strong> {{ location.zip }}</p>
      <p><strong>Latitude:</strong> {{ location.latitude }}</p>
      <p><strong>Longitude:</strong> {{ location.longitude }}</p>
    </div>
  </div>
</template>
