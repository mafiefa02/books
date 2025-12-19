<template>
  <div class="p-6">
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <!-- Users Card -->
      <div
        class="
          p-6
          bg-white
          border
          rounded-lg
          shadow-sm
          dark:bg-gray-800 dark:border-gray-700
        "
      >
        <h3 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
          {{ t`Users` }}
        </h3>
        <p class="mb-4 text-gray-600 dark:text-gray-300">
          {{ t`Manage users, assign roles, and set passwords.` }}
        </p>
        <Button
          type="primary"
          @click="
            router.push({ name: 'ListView', params: { schemaName: 'User' } })
          "
        >
          {{ t`Manage Users` }}
        </Button>
      </div>

      <!-- Roles Card -->
      <div
        class="
          p-6
          bg-white
          border
          rounded-lg
          shadow-sm
          dark:bg-gray-800 dark:border-gray-700
        "
      >
        <h3 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
          {{ t`Roles` }}
        </h3>
        <p class="mb-4 text-gray-600 dark:text-gray-300">
          {{ t`Define roles and permissions for different features.` }}
        </p>
        <Button
          type="primary"
          @click="
            router.push({ name: 'ListView', params: { schemaName: 'Role' } })
          "
        >
          {{ t`Manage Roles` }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router';
import Button from 'src/components/Button.vue';
import { t } from 'fyo'; // Import t directly

export default defineComponent({
  name: 'ManageRolesUsers',
  components: {
    Button,
  },
  setup() {
    const router = useRouter();
    return { router, t }; // Return t directly
  },
});
</script>
