# Markdown from scratch

Write a clear README, explain a function, and turn a few lines of text into a diagram. Copy the examples into a file named `README.md` and open its Markdown preview as you go.

- [Markdown basics](#1-markdown-basics)
- [Code and functions](#2-code-and-functions)
- [Mermaid diagrams](#3-mermaid-diagrams)
- [Building complex Mermaid graphs](#building-complex-mermaid-graphs)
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

## Building complex Mermaid graphs

Let's map what happens after someone uploads a photo. The upload service checks the file, a queue holds valid jobs, and a worker creates thumbnails. We'll build the diagram in three passes.

### Start with the main path

Write down the steps for a successful upload. Use short, descriptive IDs such as `Validate` and `Resize`. The labels inside brackets can be more descriptive.

````markdown
```mermaid
flowchart TD
    Upload[Upload a photo] --> Validate[Check the file]
    Validate --> Queue[Thumbnail queue]
    Queue --> Resize[Create thumbnail]
    Resize --> Store[Save thumbnail]
```
````

### Add decisions and group related steps

In the full example below, look for three changes.

1. **Show what can go wrong.** Use braces for a decision and label each outgoing arrow. An unsupported file ends at an error message. A temporary resize failure goes back to the queue.
2. **Group steps by who handles them.** Wrap related nodes in `subgraph ID [Visible name]` and `end`. Define the nodes inside their groups, then connect groups by drawing arrows between node IDs.
3. **Give dashed arrows a meaning.** Use `Resize -.-> Queue` for the retry. A solid arrow shows a normal handoff in this example. A dashed arrow labeled “Retry” is easy to spot when tracing a failure.

**Copy the complete Markdown**

````markdown
```mermaid
flowchart TD
    accTitle: Photo upload and thumbnail processing
    accDescr: The upload service checks each photo. Valid files go to a queue for resizing. Temporary failures return to the queue.

    subgraph Intake [Upload service]
        Upload[Upload a photo] --> Validate{Supported file?}
        Validate -->|No| Reject[Show file error]
    end

    Queue[(Thumbnail queue)]

    subgraph Worker [Thumbnail worker]
        Resize[Create thumbnail] -->|Success| Store[Save thumbnail]
    end

    Validate -->|Yes| Queue
    Queue --> Resize
    Resize -. Retry .-> Queue
```
````

**Rendered diagram**

```mermaid
flowchart TD
    accTitle: Photo upload and thumbnail processing
    accDescr: The upload service checks each photo. Valid files go to a queue for resizing. Temporary failures return to the queue.

    subgraph Intake [Upload service]
        Upload[Upload a photo] --> Validate{Supported file?}
        Validate -->|No| Reject[Show file error]
    end

    Queue[(Thumbnail queue)]

    subgraph Worker [Thumbnail worker]
        Resize[Create thumbnail] -->|Success| Store[Save thumbnail]
    end

    Validate -->|Yes| Queue
    Queue --> Resize
    Resize -. Retry .-> Queue
```

`accTitle` and `accDescr` give the rendered diagram an accessible title and description. [Mermaid accessibility syntax](https://mermaid.js.org/config/accessibility.html)

### Make the layout easier to follow

- **Pick a reading direction.** Start with `TD` for a tall diagram. Try `LR` when you have room to read it left to right.
- **Preview after adding each branch.** Follow each path from the starting node. Check where it ends or where it returns.
- **Check cross-group arrows first when a group changes direction.** If a node inside a subgraph connects directly to a node outside it, the subgraph inherits the parent direction. [Flowchart subgraph directions](https://mermaid.js.org/syntax/flowchart.html#direction-in-subgraphs)
- **Split the diagram when readers have two different questions.** Keep the flowchart for “Where does the photo go?” Use a separate sequence diagram for “Which service sends each message, and when?”

**Try it.** Add a decision that checks whether the retry limit was reached. Send one branch back to the queue and the other to a node named `Show processing error`. Paste the text inside the backticks into the editor. [Mermaid Live Editor](https://mermaid.live/)

### Pick the diagram that answers your question

| Question | Diagram | What to look up |
| --- | --- | --- |
| What are the steps and branches? | Flowchart | [Node shapes, arrows, and subgraphs](https://mermaid.js.org/syntax/flowchart.html) |
| Who calls whom, and in what order? | Sequence diagram | [Alternatives, loops, and parallel messages](https://mermaid.js.org/syntax/sequenceDiagram.html) |
| Which states can a job move through? | State diagram | [States and transitions](https://mermaid.js.org/syntax/stateDiagram.html) |
| How do database tables relate? | Entity relationship diagram | [Relationships and cardinality](https://mermaid.js.org/syntax/entityRelationshipDiagram.html) |
| How do classes connect? | Class diagram | [Members and relationships](https://mermaid.js.org/syntax/classDiagram.html) |

Browse [rendered Mermaid examples](https://mermaid.js.org/syntax/all-examples.html) for patterns to adapt and the [Mermaid layout reference](https://mermaid.js.org/config/layouts.html) for layout options.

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
