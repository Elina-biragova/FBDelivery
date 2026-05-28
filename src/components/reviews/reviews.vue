<template>
	<section class="reviews">
		<div class="reviews__wrapper container">
			<h2 class="reviews__title title__style">Отзывы</h2>
			<div class="reviews__slider g-flex">
				<button class="reviews__prev reviews__btn" @click="prev">
					<img src="@/assets/svg/FB__reviews-BtnPrev.svg" alt="Назад">
				</button>
				<div class="reviews__slides">
					<div class="reviews__track" :style="{ transform: `translateX(-${currentIndex * (50 + 0.9)}%)` }">
						<div class="reviews__review" v-for="review in object.reviews">
							<h3 class="reviews__review-text">{{ review.text }}</h3>
							<div class="reviews__review-wr g-flex">
								<p class="reviews__review-user">{{ review.user }}</p>
								<img :src="review.image">
							</div>
						</div>
					</div>
					<div class="reviews__track reviews__track-mob" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
						<div class="reviews__review" v-for="review in object.reviews">
							<h3 class="reviews__review-text">{{ review.text }}</h3>
							<div class="reviews__review-wr g-flex">
								<p class="reviews__review-user">{{ review.user }}</p>
								<img :src="review.image">
							</div>
						</div>
					</div>
				</div>
				<button class="reviews__next reviews__btn" @click="next">
					<img src="@/assets/svg/FB__reviews-BtnNext.svg" alt="Вперед">
				</button>
			</div>
		</div>
	</section>
</template>
<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()

	const currentIndex = ref(0)

	const next = () =>
	{
	  if (currentIndex.value < object.reviews.length - 2) { currentIndex.value++ }
	  else { currentIndex.value = 0 }
	}
	const prev = () =>
	{
	  if (currentIndex.value > 0) { currentIndex.value-- }
	  	else { currentIndex.value = object.reviews.length - 2 }
	}
</script>
<style lang="scss" scoped>
	@use "reviews.scss"
</style>