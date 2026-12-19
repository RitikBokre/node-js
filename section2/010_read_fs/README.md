# read-file-ritik

Count the words in a text file from the command line.

## Usage

Run it without installing:

```sh
npx read-file-ritik <file> [word]
```

Or install it globally:

```sh
npm install -g read-file-ritik
read-file-ritik <file> [word]
```

- `read-file-ritik notes.txt` prints the count of every word.
- `read-file-ritik notes.txt node` prints how many times `node` appears.

Matching is case-insensitive.
