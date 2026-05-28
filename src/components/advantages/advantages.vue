<template>
	<section class="advantages">
		<div class="advantages__wrapper container">
			<h2 class="advantages__title title__style">Наши преимущества</h2>
			<div class="advantages__items">
				<div class="advantages__item" v-for="advantage in object.advantages">
					<img :src="advantage.image">
					<div class="advantages__text">
						<h2 class="advantages__item-title">{{ advantage.title }}</h2>
						<p class="advantages__item-subTitle">{{ advantage.subTitle }}</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>

<style lang="scss" scoped>
	@use "advantages.scss"
</style>