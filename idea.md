Generate better prompt from bad prompt, then execute.

We want to generate a metaprompt from a (vague) prompt.
As an optional second phase we may want to execute the metaprompt with one or more AIs, & blend their results into a big prompt.
As a third phase we send the generated prompt to one or more AI's, show all results separately, and a blended response as well.

The UX is a single text box prompt input.  
The application is app.wasm and its wrapper html, javascript page.
The source is C or Zig or Lua or wasm directly, or whatever generates the smallest wasm.  
The hosting can be cloudflare or github pages or vercel, or this OCI node.
The wrapper html and javascript should be password protected in the html, not authenticated. 
The gh and git init and stuff is needed for this new project in this directory.
If appropriate, I am curious about integrating https://github.com/arfct/itty-bitty and / or https://leanrada.com/htmz/
One of my purposes is to create a very very small target web application.  

I assume I shall need to enable openrouter and API keys.


The original prompt is assumed to lack context for the AI related to the author's purpose, the expected 
outcomes, results, the goal(s), end-state, constraints, target audience, etc.


