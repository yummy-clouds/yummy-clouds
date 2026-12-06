import type { ProductDoc } from '../types/docs';

export const kofiProduct: ProductDoc = {
  id: 'kofi',
  name: 'Kofi',
  fullName: 'Kofi Programming Language',
  tagline:
    'Kofi is a lightweight, compiled programming language that transpiles to C and compiles directly to native binaries.',
  category: 'Programming Language',
  status: 'Active',
  badges: ['.kf source', 'Transpiles to C', 'Native binaries'],
  highlights: [
    {
      label: 'Compilation Pipeline',
      value: 'Kofi -> C -> Native',
      description: 'Transpiles .kf programs to C and produces executable native binaries.',
    },
    {
      label: 'Type System',
      value: '6 Built-in Types',
      description: 'int, flt, bln, stg, nil, and homogeneous dynamic vector(T) arrays.',
    },
    {
      label: 'Compiler Core',
      value: 'C99 Toolchain',
      description: 'Built from src/main.c, lexer.c, parser.c, codegen.c, and util.c with gcc.',
    },
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      group: 'Getting Started',
      summary:
        'What Kofi is, how it compiles source files into native executables, and its core design goals.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kofi is a lightweight, compiled programming language built by yummy-clouds. It takes `.kf` source programs, transpiles them to C, and compiles them directly into native binaries.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Minimal syntax, native execution',
          text: 'Kofi keeps declarations, loops, vectors, and console I/O concise—supporting type inference with var, Go-style for loops, dynamic vector(T) arrays, and specifier-free printf and scanf.',
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'hello.kf',
          code: `fc main() {
    printf("hello world")
}`,
          output: `hello world`,
        },
      ],
    },
    {
      id: 'building-compiler',
      title: 'Installation',
      group: 'Getting Started',
      summary: 'Build kofi.exe using Make on Windows, Linux, or macOS, or compile directly with gcc.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Ensure `gcc` is installed and available on your PATH, then build the Kofi compiler using Make or by invoking `gcc` manually.',
        },
        {
          type: 'os-tabs',
          title: 'Clone the repo and build with Make',
          tabs: [
            {
              id: 'linux-macos',
              label: 'Linux / macOS',
              language: 'bash',
              code: 'git clone https://github.com/yummy-clouds/kofi.git && cd kofi',
              note: 'Runs the Makefile using GNU Make on Linux or macOS.',
            },
            {
              id: 'windows',
              label: 'Windows (MinGW)',
              language: 'bash',
              code: 'git clone https://github.com/yummy-clouds/kofi.git && cd kofi',
              note: 'Runs the Makefile using MinGW on Windows.',
            },
          ],
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Compile with gcc directly',
          code: 'gcc -Wall -Wextra -std=c99 -g src/main.c src/lexer.c src/parser.c src/codegen.c src/util.c -o kofi.exe',
        },
      ],
    },
    {
      id: 'running-programs',
      title: 'Running Programs',
      group: 'Getting Started',
      summary: 'Compile a .kf source file with kofi.exe and execute the generated native binary.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pass your `.kf` file to the compiled `kofi.exe` binary to transpile and build `output.exe`, then run the generated executable directly.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Compile and execute a .kf program',
          code: `./kofi.exe examples/vector.kf # ./kofi.out for linux
./output.exe`,
        },
      ],
    },
    {
      id: 'data-types',
      title: 'Data Types',
      group: 'Language Reference',
      summary:
        'Primitive types, nil uninitialized values, and generic homogeneous vector(T) collections.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kofi includes primitive scalar types, a `nil` sentinel for uninitialized variables, and typed dynamic vectors (`vector(T)`).',
        },
        {
          type: 'table',
          columns: ['Type', 'Description', 'Example Values'],
          rows: [
            { cells: ['int', 'Integers', '42, -7'], codeColumns: [0, 2] },
            { cells: ['flt', 'Floating-point numbers', '3.14, 0.5'], codeColumns: [0, 2] },
            { cells: ['bln', 'Booleans', 'true, false'], codeColumns: [0, 2] },
            { cells: ['stg', 'Strings', '"hello world"'], codeColumns: [0, 2] },
            { cells: ['nil', 'Uninitialized value / nil', 'nil'], codeColumns: [0, 2] },
            {
              cells: ['vector(T)', 'Homogeneous dynamic arrays', 'vector(int), vector(stg)'],
              codeColumns: [0, 2],
            },
          ],
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'types.kf',
          code: `fc test_types() {
    var a: int = 42
    var b: flt = 3.14
    var c: bln = true
    var d: bln = false
    var e: stg = "kofi language"
    var f: nil = nil

    printf("--- Testing initialized types ---")
    printf("", a, )
    printf("", b, )
    printf("", c, )
    printf("", d, )
    printf("", e, )
    printf("", f, )

    printf("--- Testing uninitialized nil types ---")
    var uninit_str: stg
    var uninit_nil: nil
    var uninit_any
    printf("", uninit_str)
    printf("", uninit_nil)
    printf("", uninit_any)
}

fc add_flt(x: flt, y: flt) => flt {
    return x + y
}

fc is_positive(x: int) => bln {
    return x > 0
}

fc main() {
    test_types()
    printf("--- Functions with new types ---")
    printf("", add_flt(1.5, 2.5))
    printf("", is_positive(10))
    printf("", is_positive(-5))
}`,
        },
      ],
    },
    {
      id: 'variables',
      title: 'Variables (var)',
      group: 'Language Reference',
      summary: 'Declare variables with explicit types, type inference, or default nil values.',
      blocks: [
        {
          type: 'paragraph',
          text: 'All variable declarations in Kofi use the `var` keyword. You can specify a type explicitly, let Kofi infer the type from the initializer, or omit the initializer to default to `nil`.',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'Explicit typed',
              badge: 'Annotated',
              code: 'var x: int = 10',
              description: 'Declares a variable with an explicit type annotation and initial value.',
            },
            {
              title: 'Inferred type',
              badge: 'Inferred',
              code: 'var y = 3.14',
              description: 'Omits the type annotation and infers the type from the assigned literal.',
            },
            {
              title: 'Uninitialized',
              badge: 'Defaults to nil',
              code: 'var z: stg',
              description: 'Declares a typed variable without a value; its initial value is nil.',
            },
          ],
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'variables.kf',
          code: `var x: int = 10
var y = 3.14
var z: stg

printf("x = ", x, "\\n")
printf("y = ", y, "\\n")
printf("z = ", z, "\\n")`,
        },
      ],
    },
    {
      id: 'vectors',
      title: 'Vectors & Arrays',
      group: 'Language Reference',
      summary:
        'Homogeneous dynamic arrays initialized with braces and manipulated via size, add, remove, and indexing.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Vectors are homogeneous dynamic arrays typed as `vector(T)`. Elements are initialized inside curly braces and support index-based reads, writes, insertion, value removal, and direct printing.',
        },
        {
          type: 'table',
          columns: ['Syntax', 'Behavior', 'Notes'],
          rows: [
            {
              cells: ['var v: vector(int) = {1, 2, 3}', 'Initialization', 'Creates a typed vector with initial elements'],
              codeColumns: [0],
            },
            {
              cells: ['v.size()', 'Length lookup', 'Returns the current number of elements in the vector'],
              codeColumns: [0],
            },
            {
              cells: ['v.add(element, index)', 'Insert at index', 'Inserts element at index; duplicates are allowed (unlike a set)'],
              codeColumns: [0],
            },
            {
              cells: ['v.remove(element)', 'Remove by value', 'Removes the first occurrence of element by value'],
              codeColumns: [0],
            },
            {
              cells: ['v[i]', 'Index access & assignment', 'Read or update an element at index i, e.g. v[0] = 100'],
              codeColumns: [0],
            },
          ],
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'vector.kf',
          code: `var v: vector(int) = {1, 2, 3}
v[0] = 100
v.add(4, 3)
v.remove(2)

printf("Items: ", v, "\\n")
printf("Size: ", v.size(), "\\n")`,
          output: `Items: {100, 3, 4}\nSize: 3`,
        },
      ],
    },
    {
      id: 'control-flow',
      title: 'Control Flow',
      group: 'Language Reference',
      summary: 'Conditional branching with if, else if, and else blocks.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kofi provides standard conditional branching using `if`, `else if`, and `else` blocks enclosed in curly braces.',
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'conditions.kf',
          code: `var score: int = 85

if score >= 90 {
    printf("Grade: A\\n")
} else if score >= 75 {
    printf("Grade: B\\n")
} else {
    printf("Grade: C\\n")
}`,
          output: `Grade: B`,
        },
      ],
    },
    {
      id: 'loops',
      title: 'Loops (for)',
      group: 'Language Reference',
      summary: 'A single Go-style for statement supporting three-clause, condition-only, and infinite loops.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kofi uses a single Go-style `for` keyword for all iteration patterns, paired with `break` and `continue` for loop control.',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Three-clause loop',
              code: 'for var i: int = 0; i < 10; i = i + 1 { ... }',
              description: 'Standard initialization, condition, and post-iteration update.',
            },
            {
              label: 'While-style condition loop',
              code: 'for count > 0 { ... }',
              description: 'Evaluates a boolean condition before each iteration.',
            },
            {
              label: 'Infinite loop',
              code: 'for { ... break }',
              description: 'Loops indefinitely until exited with break.',
            },
            {
              label: 'Loop control',
              code: 'break / continue',
              description: 'Exit the current loop immediately or skip to the next iteration.',
            },
          ],
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'loops.kf',
          code: `for var i: int = 0; i < 5; i = i + 1 {
    if i == 2 {
        continue
    }
    printf("", i, "\\n")
}

var count: int = 3
for count > 0 {
    printf("Countdown: ", count, "\\n")
    count = count - 1
}

for {
    printf("Done\\n")
    break
}`,
        },
      ],
    },
    {
      id: 'input-output',
      title: 'Input & Output',
      group: 'Language Reference',
      summary: 'Specifier-free console output with printf and pointer-free user input with scanf.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Console I/O in Kofi removes C format specifiers and address-of pointers. Both `printf` and `scanf` handle Kofi types directly.',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'Output with printf',
              badge: 'No format specifiers',
              code: 'printf("Value: ", a, "\\n")',
              description:
                'Single output statement without forced newlines (use \\n). Prints scalars and vectors directly—e.g. printf("", v, "\\n") outputs {1, 2, 3}.',
            },
            {
              title: 'Input with scanf',
              badge: 'No & pointers',
              code: 'scanf("enter a num: ", a)',
              description:
                'Single input statement with an optional prompt string and no & pointer syntax required.',
            },
          ],
        },
        {
          type: 'code',
          language: 'kofi',
          title: 'io.kf',
          code: `var a: int
scanf("enter a num: ", a)
printf("Value: ", a, "\\n")

var v: vector(int) = {1, 2, 3}
printf("", v, "\\n")`,
          output: `enter a num: 7\nValue: 7\n{1, 2, 3}`,
        },
      ],
    },
  ],
};
