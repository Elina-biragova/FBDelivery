<template>
	<section class="questions">
		<div class="questions__wrapper container">
			<div class="questions__wr">
				<h2 class="questions__title title__style">Остались вопросы?</h2>
				<div class="questions__items">
					<input type="text" placeholder="Имя">
					<input type="text" placeholder="Почта">
					<input type="text" placeholder="Телефон">
					<input type="text" placeholder="Тема вопроса">
				</div>
				<input class="questions__message" type="text" placeholder="Сообщение...">
				<button class="questions__send">Оставить заявку</button>
			</div>
		</div>
	</section>
</template>
<script setup>
	import { ref } from "vue"
</script>
<style lang="scss" scoped>
	@use "questions.scss"
</style>