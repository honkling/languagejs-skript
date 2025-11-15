# languagejs-skript

A quick and dirty Skript extension for language.js.

# Usage

Load language.js, then load languagejs-skript and register it as a language:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/highlight.min.js"></script>
<script src="/dist/skript.js"></script>
<script>
    hljs.registerLanguage("skript", skript());
    hljs.highlightAll();
</script>
```

With that done, you're able to freely use Skript in your code blocks and they will be highlighted:
```html
<body>
   <pre><code class="language-skript">
    function welcome(player: player):
        loop 5 times:
            send "Hello, world!" to {_player}

    on join:
        # send welcoming message to our player
        welcome(player)
        send "Escaped "" quotes"
        add 1 to {_variable}
   </code></pre> 
</body>
```