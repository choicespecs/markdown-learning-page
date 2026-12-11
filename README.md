# Markdown from scratch

Write a clear README, explain a function, and turn a few lines of text into a diagram. Copy the examples into a file named `README.md` and open its Markdown preview as you go.

- [Markdown basics](#1-markdown-basics)
- [Code and functions](#2-code-and-functions)
- [Mermaid diagrams](#3-mermaid-diagrams)
- [Practice](#4-practice)

## 1. Markdown basics

Markdown is plain text with a few formatting cues. Start with one `#` heading for the page title, then use `##` for sections and `###` for subsections. Put a space after the `#` and leave a blank line between paragraphs.

```markdown
# Recipe app

## Getting started

Save your **favorite recipes** in one place.

- Add a recipe.
- Search by ingredient.

[See the demo](https://example.com)
```

| You want | Type | Result |
| --- | --- | --- |
| Bold | `**important**` | **important** |
| Italic | `*optional*` | *optional* |
| Inline code | `` `config.json` `` | `config.json` |
| Link | `[GitHub](https://github.com)` | [GitHub](https://github.com) |
| Bullet | `- First step` | A bulleted item |
| Numbered list | `1. First step` | A numbered item |
| Image | `![Settings screen](images/settings.png)` | An image with alt text |
| GitHub checklist | `- [ ] Add tests` | An unchecked task |

Start each list item on its own line. For an image stored in your repo, the path is relative to the Markdown file. Describe what the image shows in the square brackets.

## 2. Code and functions

Use single backticks for short names like `greet()`. For several lines, put three backticks on a line before the code and three on a line after it. Add a language name like `python` after the opening backticks to enable syntax highlighting in supported previews.

**Copy this Markdown**

````markdown
```python
def greet(name):
    return f"Hello, {name}!"
```
````

**Rendered code block**

```python
def greet(name):
    return f"Hello, {name}!"
```

A Markdown preview displays the Python code. Run it with Python to see it execute.

### Documenting a function

Give the function its own heading. Explain what it does, what the caller passes in, and what it returns. Include an example call with its expected result. If there are exceptions or side effects, describe when they happen.

````markdown
### `greet(name)`

Builds a greeting for a person.

| Input | Type | Meaning |
| --- | --- | --- |
| `name` | `str` | The person's name. |

**Returns** a string containing the greeting.

```python
greet("Sam")  # "Hello, Sam!"
```
````

## 3. Mermaid diagrams

Mermaid turns text into diagrams. GitHub renders Mermaid in Markdown files when you use a fenced block labeled `mermaid`. For GitHub Pages or a local editor, the site or preview needs its own Mermaid renderer. This site includes one.

### Flowchart for steps and decisions

Use a flowchart when one step leads to another or a decision splits into paths.

**Copy this Markdown**

````markdown
```mermaid
flowchart TD
    A[Open a Markdown file] --> B{Does the preview look right?}
    B -->|Yes| C[Share the guide]
    B -->|No| D[Fix the formatting]
    D --> B
```
````

**Rendered diagram**

```mermaid
flowchart TD
    A[Open a Markdown file] --> B{Does the preview look right?}
    B -->|Yes| C[Share the guide]
    B -->|No| D[Fix the formatting]
    D --> B
```

| Syntax | Meaning |
| --- | --- |
| `flowchart TD` | Lay out the diagram from top to bottom. Use `LR` for left to right. |
| `A[Open a Markdown file]` | Create a box with ID `A` and a visible label. |
| `B{Does the preview look right?}` | Create a decision diamond with ID `B`. |
| `A --> B` | Draw an arrow from `A` to `B`. |
| `B -->\|Yes\| C` | Add a label to the arrow. |
| `D --> B` | Reuse the existing node `B` to form a loop. |

### Sequence diagram for calls and responses

Use a sequence diagram when the order of messages between people, functions, or services matters. Read it from top to bottom.

**Copy this Markdown**

````markdown
```mermaid
sequenceDiagram
    participant App
    participant API
    App->>API: Request profile
    API-->>App: Return profile
```
````

**Rendered diagram**

```mermaid
sequenceDiagram
    participant App
    participant API
    App->>API: Request profile
    API-->>App: Return profile
```

`participant` names a column. `->>` draws a solid message arrow. `-->>` draws a dashed arrow, which this example uses for the response.

### When the preview looks wrong

- **You see ordinary text or a code block.** Check that the opening fence says `mermaid` and that your preview supports Mermaid.
- **Mermaid reports a syntax error.** Start with `flowchart TD` and `A[Start] --> B[Finish]` on separate lines. Add your nodes and arrows back one line at a time.
- **A label contains punctuation and fails to parse.** Try quoting the label, as in `A["Read README.md (first draft)"]`.
- **You want to show the literal backticks.** Wrap the example in a fence with four backticks so it can contain a three-backtick fence.

## 4. Practice

Create a mini README for a function named `double(number)`.

1. Add a title and a sentence about what the function does.
2. Show the function in a `python` code block.
3. Document its input and return value, then show what `double(4)` returns.
4. Draw a flowchart from input to calculation to result.

<details>
<summary>See one solution</summary>

````markdown
# Double a number

`double(number)` multiplies a number by two.

```python
def double(number):
    return number * 2

double(4)  # 8
```

**Input** An integer or floating-point number.

**Returns** The input multiplied by two.

```mermaid
flowchart LR
    A[Number] --> B[Multiply by two] --> C[Result]
```
````

</details>

## References

- [GitHub Markdown formatting guide](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- [Creating diagrams on GitHub](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
- [Mermaid flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid sequence diagram syntax](https://mermaid.js.org/syntax/sequenceDiagram.html)
