declare module '*.css' {
	const content: { [className: string]: string };
	export default content;
}
// I really dunno why eslint complains for nextjs css imports?
