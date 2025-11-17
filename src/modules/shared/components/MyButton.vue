<script setup>
const props = defineProps({
    color:{
        type: String,
        default: 'primary'
    }
})

//vas a comparar la varriable pros con lo que tenga buttonClasses
const buttonClasses = {
  primary: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue',
  secondary: 'bg-gray-600 hover:bg-gray-700 focus:ring-gray',
  success: 'bg-green-600 hover:bg-green-700 focus:ring-green-3',
  danger: 'bg-red-600 hover:bg-red-700 focus:ring-red-300'
}[props.color] || 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'

</script>

<template>
    <button
        class="w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:opacity-50"
        :class="buttonClasses"
    ><slot></slot></button>
</template>