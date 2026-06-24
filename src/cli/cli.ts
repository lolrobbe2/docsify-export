import * as prompts from "@clack/prompts";


async function main() {
  prompts.intro("Convert Docsify to pdf");

  const rootFolder = await prompts.text({
    message: "root folder",
    placeholder: "folder containing index.html"
  })

  const sideBarPath = await prompts.text({
    message: "_sidebar.md path",
    placeholder:"./docs/sidebar.md",
    validate(value) {
      if()
    },
  });

  prompts.outro(`Creating ${sideBarPath as string}`);
}
main()