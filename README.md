# Markdown from scratch

Write a clear README, explain a function, and turn a few lines of text into a diagram. Copy the examples into a file named `README.md` and open its Markdown preview as you go.

- [Markdown basics](#1-markdown-basics)
- [Markdown tables](#markdown-tables)
- [Code and functions](#2-code-and-functions)
- [Mermaid diagrams](#3-mermaid-diagrams)
- [Building complex Mermaid graphs](#building-complex-mermaid-graphs)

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

## Markdown tables

### Start with two columns

**What you’ll see**

| Fruit | Color |
| --- | --- |
| Apple | Red |
| Banana | Yellow |

**What to type**

```markdown
| Fruit | Color |
| --- | --- |
| Apple | Red |
| Banana | Yellow |
```

The first line becomes the bold header. The line of dashes tells Markdown that a table starts here. Each line after that becomes a row, and the pipes separate the cells. Leave a blank line before the table when it follows a paragraph.

### Align text and numbers

**What you’ll see**

| Option | Status | Limit | Example |
| :--- | :---: | ---: | :--- |
| `--limit` | Optional | 25 | `list --limit 25` |
| `--format` | Required | — | `json\|csv` |
| `--verbose` | Optional | — | **Off** by default |

The status values are centered, the numbers in **Limit** line up on the right, and `json|csv` fits in one cell.

**What to type**

```markdown
| Option | Status | Limit | Example |
| :--- | :---: | ---: | :--- |
| `--limit` | Optional | 25 | `list --limit 25` |
| `--format` | Required | — | `json\|csv` |
| `--verbose` | Optional | — | **Off** by default |
```

| Separator | What it does |
| --- | --- |
| `:---` | Aligns text to the left |
| `:---:` | Centers text |
| `---:` | Aligns numbers or text to the right |

Keep one separator and one data cell per heading. Use `| |` for an empty cell and `\|` for a literal pipe, even inside backticks. You can also use bold, links, and inline code in cells.

[GitHub’s table formatting reference](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-tables)

### Group two columns under one heading

**What you’ll see**

<table>
  <caption>Exports by environment</caption>
  <thead>
    <tr>
      <th rowspan="2" scope="col">Environment</th>
      <th colspan="2" scope="colgroup">Export formats</th>
    </tr>
    <tr>
      <th scope="col">Default</th>
      <th scope="col">Optional</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Production</th>
      <td><code>json</code></td>
      <td><code>csv</code><br>Requires export access</td>
    </tr>
  </tbody>
</table>

**Export formats** spans two columns, **Environment** spans both header rows, and **Requires export access** appears on a second line in the same cell as `csv`.

**What to type**

```html
<table>
  <caption>Exports by environment</caption>
  <thead>
    <tr>
      <th rowspan="2" scope="col">Environment</th>
      <th colspan="2" scope="colgroup">Export formats</th>
    </tr>
    <tr>
      <th scope="col">Default</th>
      <th scope="col">Optional</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Production</th>
      <td><code>json</code></td>
      <td><code>csv</code><br>Requires export access</td>
    </tr>
  </tbody>
</table>
```

Use HTML for grouped headers, merged cells, and captions when your Markdown renderer allows it. `colspan="2"` covers two columns, `rowspan="2"` covers two rows, and `<br>` adds a line break inside a cell. Preview the result where you plan to publish.

### Troubleshoot a broken table

| Symptom | Check |
| --- | --- |
| The Markdown displays as plain text | Add a blank line before the table, check the separator row, and check that your renderer supports pipe tables. |
| One row has an extra column | Look for a literal pipe that needs escaping. |
| A row splits across lines | Keep it on one source line. Use `<br>` inside the cell if your renderer supports it. |
| A wide table is hard to read | Shorten the headings or split the table by topic. Put lengthy explanations below the table. |

For diagrams that show how database tables relate, see the [Mermaid database example](#map-database-tables-with-a-mermaid-er-diagram).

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

### Show parallel work in a release flowchart

After a build succeeds, unit tests and a lint check can run independently. Draw two arrows out of the build and connect both checks to a decision. Label the decision **Both checks passed?** so the reader knows it waits for both results. Mermaid draws the workflow from your description.

**Copy this Markdown**

````markdown
```mermaid
flowchart TD
    accTitle: Release checks
    accDescr: Build once, run unit tests and lint in parallel, then publish or review the failures.
    Build[Build package] --> Tests[Run unit tests]
    Build --> Lint[Run lint checks]
    Tests --> Gate{Both checks passed?}
    Lint --> Gate
    Gate -->|Yes| Publish[Publish release]
    Gate -->|No| Review[Review failures]
    Review -. Rerun after fixes .-> Build

    classDef decision fill:#fff2cb,stroke:#8a6000,color:#302100
    classDef outcome fill:#e4f2ec,stroke:#216548,color:#15382b
    class Gate decision
    class Publish,Review outcome
```
````

**Rendered diagram**

```mermaid
flowchart TD
    accTitle: Release checks
    accDescr: Build once, run unit tests and lint in parallel, then publish or review the failures.
    Build[Build package] --> Tests[Run unit tests]
    Build --> Lint[Run lint checks]
    Tests --> Gate{Both checks passed?}
    Lint --> Gate
    Gate -->|Yes| Publish[Publish release]
    Gate -->|No| Review[Review failures]
    Review -. Rerun after fixes .-> Build

    classDef decision fill:#fff2cb,stroke:#8a6000,color:#302100
    classDef outcome fill:#e4f2ec,stroke:#216548,color:#15382b
    class Gate decision
    class Publish,Review outcome
```

Write one arrow per line while the diagram is growing. Use `classDef` to define a reusable style, then `class` to apply it to one or more node IDs. This example highlights the decision and the outcomes. The labels and arrow styles still tell you what happens if you view it in grayscale. [Mermaid flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)

### Show parallel calls and alternate outcomes in a sequence diagram

A checkout service checks stock and calculates shipping at the same time. Once both checks return, checkout either shows an estimate or asks the shopper to update their cart.

**Copy this Markdown**

````markdown
```mermaid
sequenceDiagram
    accTitle: Checkout with parallel stock and shipping checks
    accDescr: Checkout calls stock and shipping independently, then returns an estimate or asks the shopper to update the cart.
    actor Shopper
    participant Checkout
    participant Stock
    participant Shipping

    Shopper->>Checkout: Request checkout estimate
    par Check availability
        Checkout->>Stock: Check cart items
        Stock-->>Checkout: Availability
    and Calculate shipping
        Checkout->>Shipping: Request shipping cost
        Shipping-->>Checkout: Shipping estimate
    end
    alt Items available
        Checkout-->>Shopper: Show total with shipping
    else Items unavailable
        Checkout-->>Shopper: Ask shopper to update cart
    end
```
````

**Rendered diagram**

```mermaid
sequenceDiagram
    accTitle: Checkout with parallel stock and shipping checks
    accDescr: Checkout calls stock and shipping independently, then returns an estimate or asks the shopper to update the cart.
    actor Shopper
    participant Checkout
    participant Stock
    participant Shipping

    Shopper->>Checkout: Request checkout estimate
    par Check availability
        Checkout->>Stock: Check cart items
        Stock-->>Checkout: Availability
    and Calculate shipping
        Checkout->>Shipping: Request shipping cost
        Shipping-->>Checkout: Shipping estimate
    end
    alt Items available
        Checkout-->>Shopper: Show total with shipping
    else Items unavailable
        Checkout-->>Shopper: Ask shopper to update cart
    end
```

Add `par` for the first concurrent branch, `and` for the next, and `end` to close the group. Use `alt` and `else` for paths chosen by a condition. Use `opt` for a single optional path, such as applying a coupon, and `loop` for repeated messages, such as checking the status of a pending job. Preview each block before nesting another one. [Mermaid sequence diagram syntax](https://mermaid.js.org/syntax/sequenceDiagram.html)

### Show how a document changes state

Use a state diagram when you need to know which transitions are allowed. This example follows a draft that can be approved, sent back for edits, or archived after publication.

**Copy this Markdown**

````markdown
```mermaid
stateDiagram-v2
    accTitle: Document approval lifecycle
    accDescr: A draft can go to review, return for edits, or be published after approval and later archived.
    [*] --> Draft
    Draft --> InReview: Submit
    InReview --> Draft: Request changes
    InReview --> Published: Approve
    Published --> Archived: Archive
    Archived --> [*]
```
````

**Rendered diagram**

```mermaid
stateDiagram-v2
    accTitle: Document approval lifecycle
    accDescr: A draft can go to review, return for edits, or be published after approval and later archived.
    [*] --> Draft
    Draft --> InReview: Submit
    InReview --> Draft: Request changes
    InReview --> Published: Approve
    Published --> Archived: Archive
    Archived --> [*]
```

Use `[*]` as the start when it appears on the left of an arrow, or the end when it appears on the right. Name states after conditions that persist, such as `Draft` or `Published`. Put the action that moves the document on the arrow after `:`. [Mermaid state diagram syntax](https://mermaid.js.org/syntax/stateDiagram.html)

### Map database tables with a Mermaid ER diagram

An entity relationship diagram shows tables as boxes, fields as rows, and relationships as lines. This example maps a customer, their orders, the items in each order, and the products those items reference.

**Copy this Markdown**

````markdown
```mermaid
erDiagram
    direction LR
    CUSTOMER ||..o{ SALES_ORDER : places
    SALES_ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||..o{ ORDER_ITEM : appears_in

    CUSTOMER {
        int id PK
        string email UK
    }
    SALES_ORDER {
        int id PK
        int customer_id FK
        date placed_on
    }
    ORDER_ITEM {
        int order_id PK, FK
        int line_number PK
        int product_id FK
        int quantity
    }
    PRODUCT {
        int id PK
        string sku UK
    }
```
````

**Rendered diagram**

```mermaid
erDiagram
    direction LR
    CUSTOMER ||..o{ SALES_ORDER : places
    SALES_ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||..o{ ORDER_ITEM : appears_in

    CUSTOMER {
        int id PK
        string email UK
    }
    SALES_ORDER {
        int id PK
        int customer_id FK
        date placed_on
    }
    ORDER_ITEM {
        int order_id PK, FK
        int line_number PK
        int product_id FK
        int quantity
    }
    PRODUCT {
        int id PK
        string sku UK
    }
```

1. Start the block with `erDiagram`. Put fields inside braces and write each one as `type name`, followed by any key markers. `PK` is a primary key, `FK` is a foreign key, and `UK` is a unique key.
2. Read the markers next to each table. In the first relationship, the marks beside `CUSTOMER` mean exactly one customer per order. The circle and crow’s foot beside `SALES_ORDER` mean a customer can have zero or many orders. The bar and crow’s foot beside `ORDER_ITEM` mean each order has one or more items.
3. Use a solid line for an identifying relationship, where the parent key forms part of the child’s identity. Here an order item is identified by its order ID and line number. Its product ID is a foreign key outside that primary key, so the product relationship is dotted.
4. Label each relationship with a verb. Keep table and field names consistent with the schema so readers can match the diagram to the database.

[Mermaid ER syntax and cardinality reference](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)

### Make a diagram easier to read

| What you want to show | How to draw it |
| --- | --- |
| A boundary between teams or services | Put related flowchart nodes in a `subgraph` and give it a short title. |
| Which arrows represent retries | Use dashed arrows and label them with the condition or action, such as “Retry after timeout.” |
| Which step readers should look at first | Give one decision or outcome a reusable `classDef` style. |
| Why a message matters | In a sequence diagram, add a line such as `Note over Checkout,Stock: Stock is checked before orders are placed`. |
| A consistent look across a whole diagram | Use Mermaid's theme configuration in diagram frontmatter and check the result in your target preview. |

Start with the most common path, then add one branch at a time. If labels or arrows crowd the diagram, try changing `TD` to `LR`, shortening node labels, or giving a detailed interaction its own sequence diagram. [Mermaid layout options](https://mermaid.js.org/config/layouts.html) · [Mermaid themes](https://mermaid.js.org/config/theming.html)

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

To preview a diagram while editing, paste the text inside the backticks into the [Mermaid Live Editor](https://mermaid.live/).

### Pick the diagram that answers your question

| Question | Diagram | What to look up |
| --- | --- | --- |
| What are the steps and branches? | Flowchart | [Node shapes, arrows, and subgraphs](https://mermaid.js.org/syntax/flowchart.html) |
| Who calls whom, and in what order? | Sequence diagram | [Alternatives, loops, and parallel messages](https://mermaid.js.org/syntax/sequenceDiagram.html) |
| Which states can a job move through? | State diagram | [States and transitions](https://mermaid.js.org/syntax/stateDiagram.html) |
| How do database tables relate? | Entity relationship diagram | [Relationships and cardinality](https://mermaid.js.org/syntax/entityRelationshipDiagram.html) |
| How do classes connect? | Class diagram | [Members and relationships](https://mermaid.js.org/syntax/classDiagram.html) |

Browse [rendered Mermaid examples](https://mermaid.js.org/syntax/all-examples.html) for patterns to adapt and the [Mermaid layout reference](https://mermaid.js.org/config/layouts.html) for layout options.

## References

- [GitHub Markdown formatting guide](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- [Creating diagrams on GitHub](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
- [Mermaid flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid sequence diagram syntax](https://mermaid.js.org/syntax/sequenceDiagram.html)
