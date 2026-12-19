# Adventures is retired

The original Next.js game remains in Git. Production serves only the static
`archive-site/` directory. It does not install dependencies, run a build,
deploy the former API routes, or send anything to a model.

The 532 opening scenes in `openings.json` come from the public repository
history. Each opening links to its source commit. The original generated
continuations and illustrations are not part of this archive.

The publication runtime is Node.js 24; it is not needed to host or browse
the static files. For a local preview, run
`python3 -m http.server --directory archive-site`.
