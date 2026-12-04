# Public resume

The public asset is the exact two-page `Om_Patel_Resume.pdf` supplied by Om on November 19, 2026.
`Om_Resume.tex` retains the earlier one-page source for reference. It does not build the current public PDF.
The `/go/resume` route redirects to that asset through `src/config/site.ts`.
Update its version query when replacing the PDF.

## Build and inspect

Install Tectonic and Poppler before building.
Run these commands from the repository root:

```sh
mkdir -p /tmp/portfolio-resume-build
tectonic -X compile --untrusted --outdir /tmp/portfolio-resume-build docs/resume/Om_Resume.tex
pdfinfo /tmp/portfolio-resume-build/Om_Resume.pdf
pdftotext -layout /tmp/portfolio-resume-build/Om_Resume.pdf /tmp/portfolio-resume-build/text.txt
pdftoppm -png -singlefile /tmp/portfolio-resume-build/Om_Resume.pdf /tmp/portfolio-resume-build/page
```

These commands build the historical one-page variant only. Do not copy it over the current public PDF.
The current download is two pages, as requested by Om. Inspect both pages before publishing.
Build the website and run `npm run test:portfolio` against the local server.
Preview the release before production. Deployment requires Om's approval.

## Source history and scope

The repository previously stored only the PDF, created on October 7, 2026.
Available local source variants did not match that PDF.
This source reconstructs its content and uses the existing Source Sans font family.
The November 18 update changes the Barlens entry and corrects the Uarra role headers.
Other sections retain the previous PDF's words. Text extraction confirms that boundary.

Om confirmed June to November 2026 for Barlens work.
The entry distinguishes the June to August co-op from September to November project development.
Om confirmed active use at 20+ hospitality locations on November 18, 2026.
This is candidate-confirmed; this update did not independently audit active use.
The entry uses no measured savings claim.

Om confirmed the 64% reduction, LangSmith evaluation, 10k-user simulated load result and AWS deployment claims on November 19.
The website now includes those claims from the new resume.
This is candidate confirmation, not an independent measurement audit.
The new PDF and website both name AWS for the Uarra deployment.

## Uarra timeline checked against LinkedIn

Read the current [LinkedIn experience page](https://www.linkedin.com/in/om-m-patel/details/experience/) on November 18, 2026.
It lists Sharperly, remotely based in Port Harcourt, Nigeria.
It shows Data Science Intern, March to July 2024, followed by Data Engineer, August 2024 to August 2025.
The Data Engineer role is full-time. The earlier role is an internship.
No later role or Present end date appears.
The website uses Sharperly (now Uarra) to preserve the known company alias.
The newly supplied PDF names Uarra and uses Data Engineering Intern.
The website retains the LinkedIn-checked Data Science Intern title; this naming discrepancy remains explicit.
The previous website and PDF started the Data Engineer role in December 2024.
They also called the earlier role Data Engineering Intern. The website headers match LinkedIn.
Responsibility bullets were subsequently updated from the November 19 resume and direct user confirmation.
