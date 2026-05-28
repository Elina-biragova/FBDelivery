<template>
	<section class="quality">
		<div class="quality__wrapper container">
			<h2 class="quality__title title__style">Гарантии качества</h2>
			<p class="quality__subTitle">Наши гарантии качества включают в себя полный спектр документов, необходимых для ввоза и вывоза товаров, а также для успешного бизнеса на мировом рынке. Мы предоставляем вам надёжность и уверенность</p>
			<div class="quality__items g-flex">
				<div class="quality__item" v-for="quality in object.qualities">
					<img :src="quality.image">
					<p>{{ quality.title }}</p>
				</div>
			</div>
			<button class="quality__seeMore">Показать больше документов</button>
		</div>
	</section>
</template>
<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>
<style lang="scss" scoped>
	@use "quality.scss"
</style>