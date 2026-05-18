# 🔺 Pyramid Generator

A JavaScript function that generates a text-based pyramid pattern using any character provided by the user.

The pyramid can be:

* Normal (vertex facing upwards)
* Inverted (vertex facing downwards)

---

# 📌 Project Objective

Create a function named `pyramid` that:

* Accepts a character, number of rows, and a Boolean value
* Builds a pyramid pattern using the given character
* Returns the pyramid as a string
* Supports both normal and inverted pyramids

---

# 💻 Code Implementation

```javascript id="y7x2kp"
function pyramid(char, rows, inverted) {
  let result = "\n";

  for (let i = 0; i < rows; i++) {
    let spaces;
    let chars;

    if (inverted === false) {
      spaces = rows - 1 - i;
      chars = 2 * i + 1;
    } else {
      spaces = i;
      chars = 2 * (rows - i) - 1;
    }

    result += " ".repeat(spaces);
    result += char.repeat(chars);
    result += "\n";
  }

  return result;
}
```

---

# 🧠 How the Pyramid Logic Works

The pyramid is built using:

* spaces
* repeated characters

Each row changes:

* the number of spaces
* the number of characters

---

# 🔺 Normal Pyramid Logic

For a normal pyramid:

```text id="a2n8qw"

   o
  ooo
 ooooo
ooooooo

```

### Pattern

| Row | Spaces | Characters |
| --- | ------ | ---------- |
| 0   | 3      | 1          |
| 1   | 2      | 3          |
| 2   | 1      | 5          |
| 3   | 0      | 7          |

### Formula Used

```javascript id="h4m9zp"
spaces = rows - 1 - i;
chars = 2 * i + 1;
```

---

# 🔻 Inverted Pyramid Logic

For an inverted pyramid:

```text id="k9v5xd"

ppppppppp
 ppppppp
  ppppp
   ppp
    p

```

### Pattern

| Row | Spaces | Characters |
| --- | ------ | ---------- |
| 0   | 0      | 9          |
| 1   | 1      | 7          |
| 2   | 2      | 5          |
| 3   | 3      | 3          |
| 4   | 4      | 1          |

### Formula Used

```javascript id="r7x1mq"
spaces = i;
chars = 2 * (rows - i) - 1;
```

---

# 🧪 Example Usage

## Example 1: Normal Pyramid

```javascript id="f5w8pc"
console.log(pyramid("o", 4, false));
```

### Output

```text id="m1v6qs"

   o
  ooo
 ooooo
ooooooo

```

---

# Example 2: Inverted Pyramid

```javascript id="z0k4ty"
console.log(pyramid("p", 5, true));
```

### Output

```text id="w8r2na"

ppppppppp
 ppppppp
  ppppp
   ppp
    p

```

---

# 📚 Concepts Learned

This project helps beginners understand:

* Functions
* Parameters
* Boolean values
* For loops
* Conditional statements
* String repetition with `.repeat()`
* Pattern generation
* Mathematical logic in programming

---

# 🚀 Features

* Supports custom characters
* Supports normal and inverted pyramids
* Dynamically adjusts spacing
* Beginner-friendly implementation

---

# 🎯 Key Idea

The pyramid works by controlling:

1. The number of leading spaces
2. The number of repeated characters

Normal pyramid:

* spaces decrease
* characters increase

Inverted pyramid:

* spaces increase
* characters decrease

---

# 📂 Project Structure

```plaintext id="s8m0vn"
pyramid-generator/
│
├── index.js
└── README.md
```

---

# 🔥 Possible Improvements

You can improve this project by:

* Allowing different characters per row
* Creating diamond patterns
* Adding color output in the console
* Building a web interface using HTML/CSS

---

# 📜 License

Free to use for learning and practice purposes.
