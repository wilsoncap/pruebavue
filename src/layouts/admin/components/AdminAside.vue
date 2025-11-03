<script setup>
import { RouterLink } from 'vue-router';

const openSidebar = defineModel()
import { Icon } from '@iconify/vue'
import AdminNavLink from './AdminNavLink.vue';


</script>


<template>
    <aside
    :class="{
        '-translate-x-full' : !openSidebar
    }"
    id="logo-sidebar" class="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700" aria-label="Sidebar">
    <div class="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
        <ul class="space-y-2 font-medium">
            <li>

                <AdminNavLink :to="{
                    name: 'admin.dashboard'
                }">
                    <span class="inline-flex w-6 h-6 justify-center items-center">
                    <Icon icon="oi:dashboard" width="23" height="23" />
                    </span>
                    <span class="ms-3">Dashboard</span>
                </AdminNavLink>

                
            </li>
        </ul>
    </div>
    </aside>
</template>