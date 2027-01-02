import sketch from '../test-sketch.tldr'

export const GET = () =>
	Response.json({
		format: sketch.format,
		height: sketch.height,
		src: sketch.src,
		width: sketch.width,
	})
