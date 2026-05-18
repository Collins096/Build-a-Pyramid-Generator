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