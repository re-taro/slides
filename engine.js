import Shiki from "@shikijs/markdown-it";

const shiki = await Shiki({
	theme: "vitesse-light",
});

export default ({ marp }) => marp.use(shiki);
