<script lang="ts">
	import { asset } from '$lib/ledger';
	import { warblers } from '$lib/data/home';
</script>

<!--
	The story behind the name. It closed the homepage, where Clarity showed
	under a quarter of visitors reaching it, so it now sits on the guides page
	with the people who came to find out who we are.
-->
<!-- ═══ WHY CARDELLINA ═══ -->
<section class="genus">
	<div class="wrap">
		<div class="genus-grid">
			<figure class="genus-mark">
				<!-- Sized so the browser reserves the space before the file arrives.
				     Without these the caption and everything under it jumped when the
				     logo loaded, which was most of one of the layout shifts. -->
				<img
					src={asset('images/cardellina-logo-r-ouLe0QMSi7BFi1G9-thumb.webp')}
					alt="The Cardellina Birding Tours logo: three Cardellina warblers"
					width="420"
					height="420"
					loading="lazy"
				/>
				<figcaption>Red Warbler · Red-faced Warbler · Pink-headed Warbler</figcaption>
			</figure>

			<div>
				<p class="eyebrow">Why "Cardellina"</p>
				<h2>Four of the five live here</h2>
				<p class="lede">
					<em>Cardellina</em> is a genus of five warblers, and four of them occur in Chiapas,
					including the Pink-headed Warbler, which is found almost nowhere else. The three on our
					logo reflect our team.
				</p>

				<ul class="warblers">
					{#each warblers as w (w.name)}
						<li>
							<span class="dot"></span>
							<div>
								<span class="nm">{w.name}</span><span class="sci">{w.sci}</span>
								<p class="rl">{@html w.role}</p>
							</div>
						</li>
					{/each}
				</ul>

				<p class="genus-foot">
					The remaining two, Wilson's and Canada Warbler, pass through Chiapas on migration each
					year.
				</p>
			</div>
		</div>
	</div>
</section>


<style>
	/* ═══ WHY CARDELLINA ═══ */
	.genus {
		background: var(--paper);
	}
	.genus-grid {
		display: grid;
		grid-template-columns: 300px 1fr;
		gap: 4.5rem;
		align-items: center;
	}
	.genus-mark img {
		width: 100%;
		max-width: 290px;
		/* Required, because the img carries width and height attributes. Without
		   a CSS height the attribute becomes the used height, and a 420-tall box
		   at 290 wide stretched the logo out of shape. The attributes are there
		   so the browser can reserve the right space before the file arrives;
		   height:auto is what lets it keep the proportions while doing so. */
		height: auto;
	}
	.genus-mark figcaption {
		font-family: var(--mono);
		font-size: 13px;
		letter-spacing: 0.06em;
		color: var(--stone);
		text-align: center;
		margin-top: 1rem;
		line-height: 1.7;
	}
	.genus h2 {
		margin-bottom: 1rem;
	}
	.genus :global(.lede) {
		margin-bottom: 2rem;
	}

	.warblers {
		list-style: none;
		margin: 0;
	}
	.warblers li {
		display: grid;
		grid-template-columns: 8px 1fr;
		gap: 1rem;
		padding: 1.05rem 0;
		border-top: 1px solid var(--rule);
		align-items: start;
	}
	.warblers li:last-child {
		border-bottom: 1px solid var(--rule);
	}
	.warblers .dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		margin-top: 9px;
	}
	.warblers li:nth-child(1) .dot {
		background: #e8a0bc;
	}
	.warblers li:nth-child(2) .dot {
		background: #c0392b;
	}
	.warblers li:nth-child(3) .dot {
		background: #9b1b12;
	}
	.warblers .nm {
		font-family: var(--display);
		font-size: 18px;
		font-weight: 500;
	}
	.warblers .sci {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--stone);
		margin-left: 7px;
	}
	.warblers .rl {
		font-size: 15px;
		color: var(--stone);
		line-height: 1.6;
		margin-top: 2px;
	}
	.warblers .rl :global(b) {
		color: var(--ink);
		font-weight: 700;
	}

	.genus-foot {
		font-size: 14.5px;
		color: var(--stone);
		margin-top: 1.5rem;
		font-style: italic;
		line-height: 1.6;
	}

	@media (max-width: 900px) {
		.genus-grid {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
		.genus-mark {
			max-width: 240px;
			margin: 0 auto;
		}
	}
</style>
