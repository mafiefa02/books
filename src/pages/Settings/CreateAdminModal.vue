<template>
  <div
    class="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black bg-opacity-50
    "
  >
    <div
      class="w-full max-w-md p-6 bg-white rounded-lg shadow-xl dark:bg-gray-800"
    >
      <h3 class="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        {{ t`Create Admin Account` }}
      </h3>
      <p class="mb-4 text-sm text-gray-600 dark:text-gray-300">
        {{
          t`Enable Role Based Access Control requires an initial administrator account.`
        }}
      </p>

      <form @submit.prevent="createAdmin">
        <div class="mb-4">
          <label
            class="
              block
              mb-2
              text-sm
              font-bold
              text-gray-700
              dark:text-gray-300
            "
          >
            {{ t`Username` }}
          </label>
          <input
            v-model="username"
            type="text"
            required
            class="
              w-full
              px-3
              py-2
              leading-tight
              text-gray-700
              border
              rounded
              shadow
              appearance-none
              focus:outline-none focus:shadow-outline
              dark:bg-gray-700 dark:text-white dark:border-gray-600
            "
          />
        </div>
        <div class="mb-4">
          <label
            class="
              block
              mb-2
              text-sm
              font-bold
              text-gray-700
              dark:text-gray-300
            "
          >
            {{ t`Password` }}
          </label>
          <input
            v-model="password"
            type="password"
            required
            class="
              w-full
              px-3
              py-2
              leading-tight
              text-gray-700
              border
              rounded
              shadow
              appearance-none
              focus:outline-none focus:shadow-outline
              dark:bg-gray-700 dark:text-white dark:border-gray-600
            "
          />
        </div>
        <div class="mb-6">
          <label
            class="
              block
              mb-2
              text-sm
              font-bold
              text-gray-700
              dark:text-gray-300
            "
          >
            {{ t`Full Name` }}
          </label>
          <input
            v-model="fullName"
            type="text"
            required
            class="
              w-full
              px-3
              py-2
              leading-tight
              text-gray-700
              border
              rounded
              shadow
              appearance-none
              focus:outline-none focus:shadow-outline
              dark:bg-gray-700 dark:text-white dark:border-gray-600
            "
          />
        </div>

        <div class="flex justify-end gap-2">
          <Button type="secondary" @click="$emit('cancel')">
            {{ t`Cancel` }}
          </Button>
          <Button type="primary" native-type="submit" :disabled="loading">
            {{ t`Create Admin` }}
          </Button>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Button from 'src/components/Button.vue';
import { fyo } from 'src/initFyo';
import { t } from 'fyo'; // Import t directly
import { handleErrorWithDialog } from 'src/errorHandling';

export default defineComponent({
  name: 'CreateAdminModal',
  components: { Button },
  emits: ['cancel', 'created'],
  setup() {
    return { t }; // Return t directly
  },
  data() {
    return {
      username: '',
      password: '',
      fullName: '',
      loading: false,
    };
  },
  methods: {
    async createAdmin() {
      this.loading = true;
      try {
        // 1. Create 'Admin' Role if not exists
        const roles = await fyo.db.getAll('Role');
        let adminRole = roles.find((r) => r.name === 'Admin');

        if (!adminRole) {
          const roleDoc = fyo.doc.getNewDoc('Role', {
            name: 'Admin',
            role_name: 'Administrator',
            permissions: [],
          });
          // Manually set createdBy/modifiedBy since no user is logged in yet
          roleDoc.createdBy = 'Administrator';
          roleDoc.modifiedBy = 'Administrator';
          await roleDoc.sync();
        }

        // 2. Create User
        const userDoc = fyo.doc.getNewDoc('User', {
          authname: this.username,
          authpass: this.password,
          full_name: this.fullName,
          role: 'Admin',
        });
        userDoc.createdBy = 'Administrator';
        userDoc.modifiedBy = 'Administrator';
        await userDoc.sync();

        this.$emit('created');
      } catch (e) {
        console.error(e);
        await handleErrorWithDialog(e);
      } finally {
        this.loading = false;
      }
    },
  },
});
</script>
