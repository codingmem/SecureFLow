
# SecureFlow – Security-Gated DevSecOps CI/CD Pipeline

SecureFlow is a hands-on DevSecOps project that integrates automated security testing into a CI/CD pipeline using GitHub Actions.

The project demonstrates how application testing, static analysis, dependency auditing, container vulnerability scanning, and dynamic application security testing can work together to identify security issues before deployment.

## Project Objectives

- Automate application testing and security checks.
- Detect insecure coding practices and hardcoded credentials.
- Identify vulnerable application dependencies.
- Scan Docker images for HIGH and CRITICAL vulnerabilities.
- Perform Dynamic Application Security Testing using OWASP ZAP.
- Generate downloadable security reports.
- Demonstrate how security gates can block a CI/CD pipeline when a vulnerability is detected.

## Technology Stack

| Category | Tools |
|---|---|
| Programming language | JavaScript |
| Backend | Node.js, Express.js |
| Testing | Jest, Supertest |
| CI/CD | GitHub Actions |
| SAST | Semgrep |
| Dependency scanning | npm audit |
| Containerization | Docker |
| Container security | Trivy |
| DAST | OWASP ZAP |
| Version control | Git, GitHub |

## CI/CD Security Pipeline

The GitHub Actions workflow runs on pushes and pull requests targeting the `main` branch.

Pipeline stages:

1. Checkout the repository.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Run automated application tests.
5. Audit production dependencies.
6. Audit the complete dependency tree.
7. Scan application source code using Semgrep.
8. Detect hardcoded credentials using a custom Semgrep rule.
9. Build the SecureFlow Docker image.
10. Scan the image using Trivy.
11. Build and start the remediated DAST application.
12. Scan the application using OWASP ZAP.
13. Verify and upload the ZAP HTML report.
14. Clean up the DAST container and network.

## Security Controls

### 1. Static Application Security Testing – Semgrep

Semgrep analyzes application source code for potential security issues.

SecureFlow also includes a custom rule:

`security-labs/hardcoded-credentials.yml`

This rule detects hardcoded values in variables with names such as PASSWORD, SECRET, TOKEN, and API KEY.

### 2. Dependency Security – npm audit

Two dependency checks are configured:

- Production dependency audit: blocks moderate and higher severity vulnerabilities.
- Full dependency audit: blocks high and critical severity vulnerabilities.

### 3. Container Security – Trivy

Trivy scans the built Docker image for operating system and library vulnerabilities.

The pipeline is configured to fail when HIGH or CRITICAL vulnerabilities are detected.

### 4. Dynamic Application Security Testing – OWASP ZAP

OWASP ZAP performs a baseline scan against the remediated Express application.

The workflow:
- Builds the remediated DAST Docker image.
- Starts the application in a dedicated Docker network.
- Runs the ZAP baseline scan.
- Generates an HTML report.
- Uploads the report as a GitHub Actions artifact.

The ZAP scan uses `-I` to tolerate warning-level findings while retaining failure-level checks.

The report artifact is retained for 30 days.

## DAST Lab: Vulnerable vs. Remediated

The project contains two DAST application versions:

- `vulnerable-app.js`: intentionally omits selected security headers.
- `remediated-app.js`: implements additional security headers and disables the Express `X-Powered-By` header.

The local OWASP ZAP comparison produced:

| Metric | Vulnerable | Remediated |
|---|---:|---:|
| PASS | 62 | 66 |
| WARN-NEW | 6 | 2 |
| FAIL-NEW | 0 | 0 |

The remaining warnings are documented in the DAST lab README and reports rather than suppressed.

## Security Gate Demonstration

SecureFlow was tested using a controlled hardcoded-credential example.

**Test procedure:**

1. Introduced a fake hardcoded password in `security-labs/vulnerable-example.js`.
2. Ran the custom Semgrep rule.
3. Confirmed that Semgrep detected the credential.
4. Pushed the test change to GitHub.
5. Confirmed that GitHub Actions failed at the hardcoded-credential scan.
6. Replaced the hardcoded value with an environment variable reference.
7. Pushed the remediation.
8. Confirmed that the pipeline completed successfully.

This demonstrates that the configured security gate can block the pipeline when the custom credential rule detects a finding.

## Project Structure

```text
SecureFlow/
│
├── .github/
│   └── workflows/
│       └── semgrep.yml
│
├── security-labs/
│   ├── dast/
│   │   ├── Dockerfile
│   │   ├── vulnerable-app.js
│   │   ├── remediated-app.js
│   │   ├── zap.yaml
│   │   ├── README.md
│   │   ├── zap-baseline-report.html
│   │   └── zap-remediated-report.html
│   │
│   ├── hardcoded-credentials.yml
│   └── vulnerable-example.js
│
├── src/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── app.test.js
│
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Run Locally

### Prerequisites

- Node.js 22
- npm
- Docker
- Git

### Clone the repository

```bash
git clone https://github.com/codingmem/SecureFLow.git
cd SecureFLow
```

### Install dependencies

```bash
npm ci
```

### Run application tests

```bash
npm test
```

### Start the application

```bash
npm start
```

The application runs on port 3000 by default.

Available endpoints:

- `http://localhost:3000/`
- `http://localhost:3000/health`

### Build the Docker image

```bash
docker build -t secureflow:latest .
```

### Run the Docker container

```bash
docker run --rm -p 3000:3000 secureflow:latest
```

## OWASP ZAP Reports

The repository includes the local DAST comparison reports:

- `security-labs/dast/zap-baseline-report.html`
- `security-labs/dast/zap-remediated-report.html`

The GitHub Actions workflow also uploads a fresh report as an artifact named:

`secureflow-zap-dast-report`

Open the successful workflow run and download it from the Artifacts section.

## What I Learned

Through this project, I gained practical experience with:

- Building automated CI/CD workflows.
- Integrating SAST, DAST, SCA, and container security tools.
- Writing custom Semgrep security rules.
- Configuring security gates in GitHub Actions.
- Building and hardening Docker images.
- Investigating scan findings and remediating security issues.
- Generating and publishing security scan reports.

## Future Improvements

- Add a deployment stage with a controlled deployment environment.
- Integrate additional security testing and monitoring.
- Improve reporting and security metrics.
- Explore infrastructure-as-code security scanning.

## Author

Developed as a hands-on DevSecOps learning project.

**GitHub:** https://github.com/codingmem
