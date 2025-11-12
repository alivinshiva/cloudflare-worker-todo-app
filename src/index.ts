const main : ExportedHandler<Env>  = {
	async fetch(request, env, ctx) {
		return new Response('Hello World! from cloudflare worker');
	},
}


export default main;
