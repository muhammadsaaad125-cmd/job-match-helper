# Job Match Helper

A free tool that compares your CV with a job advert. It runs in your browser, needs no account and does not upload your CV.

## What it does

- Reads your CV from a PDF, Word (.docx) or text file, or from pasted text
- Scores how many of the advert's skills appear in your CV
- Lists missing skills, with essential and desirable ones kept apart
- Flags what the advert says about visa sponsorship
- Shows the years of experience requested
- Drafts a cover letter that only mentions skills found in your CV

It does not submit applications. You check and send each one yourself.

## Use it

Download the project and open `index.html` in a browser. There is nothing to install.

## Limits

- The skill list covers civil engineering, general and some software skills. For other fields, use the list of repeated words.
- It matches words, so it can miss skills that are described differently.
- The sponsorship check reads the advert's wording only. Always confirm with the employer.
- Adverts and CVs must be in English. Scanned PDFs and old .doc files cannot be read.
- Text from CVs with columns or tables can come out in the wrong order, so check it first.

## Tests

With Node.js 20 or later:

```
npm test
```

## Plans

- Read scanned CVs
- Add skill lists for more professions
- Support more countries and languages

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Adding skills for your own profession is a good first contribution.

## License

[MIT](LICENSE). The `vendor` folder holds [pdf.js](https://github.com/mozilla/pdf.js) (Apache 2.0) and [mammoth.js](https://github.com/mwilliamson/mammoth.js) (BSD 2-Clause), with their licenses.
