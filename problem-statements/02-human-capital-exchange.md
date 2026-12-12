# Track 2: Human Capital Exchange

**What if companies could discover hidden talent within their own teams?**

## 1. Background

When a new project needs a skill, most companies open a job posting. An external hire takes weeks, costs a recruiter fee, and needs months to learn the business. In many cases a person who already works at the company has the skill. Nobody knows, because the only record of that person is a job title and a CV from the day they joined.

Skills change faster than HR records. An accountant learns Python to automate reports. A support agent runs a design community at the weekend. A backend engineer shipped a machine-learning feature last year. None of this is in the HR system.

## 2. Users

| User | What they want | What goes wrong today |
|------|----------------|-----------------------|
| **Project or team lead** | The right people for a project, quickly | Asks around, picks people they already know |
| **HR / L&D lead** | A true picture of skills and gaps across the company | Works from job titles and old spreadsheets |
| **Employee** | Projects that use and grow their skills | Their skills are invisible outside their team |
| **Leadership** | To decide: train, move, or hire | No data to compare the three options |

## 3. The problem in detail

1. **Skill data is stale.** It is collected at hiring and rarely updated.
2. **Skill data is self-reported and unstructured.** "Good at Excel" and "advanced data modelling" can mean the same thing or very different things.
3. **Evidence of skill exists but is scattered.** Project histories, tickets, code, documents and certificates show real skill, and nobody connects them.
4. **Staffing depends on who the manager knows.** People in other teams or other offices are not considered.
5. **Gaps are found late.** The company learns it lacks a skill when a project is already delayed.
6. **Hire-versus-train decisions have no numbers.** Nobody can say "three people are 80% ready for this role".

## 4. What to build

A skills intelligence platform that maps what employees can do, shows where the company has gaps, and recommends internal people for projects.

### Must have (MVP)

- **Skill profile per employee.** A list of skills with a proficiency level and the **evidence** for each (project, certificate, self-report, manager review).
- **Skill extraction.** Build the profile from unstructured input: CVs, project descriptions, or work summaries.
- **Skill normalisation.** Map different words for the same skill to one entry. "ReactJS", "React.js" and "React" are one skill.
- **Project requirement intake.** A lead describes a project. The system extracts the required skills and levels.
- **Internal match.** Ranked list of employees for the project, with reasons, missing skills, and current availability.
- **Gap view.** For a team or the company: skills needed by planned projects compared with skills available.

### Stretch

- **Adjacent skills.** Identify people who lack a skill but can learn it quickly, based on related skills they have.
- **Learning path.** For a gap, recommend what a specific person should learn to close it.
- **Train / move / hire recommendation** for each gap, with an estimated time for each option.
- **Team builder.** Staff a whole project team within availability limits, not one role at a time.
- **Employee view.** An employee sees open projects that fit them and can state interest.

## 5. Demo scenario

Your demo must show this story from start to finish:

> **Nimbus Retail**, a company of 60 people, wins a project to build a demand-forecasting dashboard. It needs: one data engineer, one person with time-series forecasting, one frontend developer, and one person with retail domain knowledge. The first plan is to hire two contractors.
>
> 1. The project lead enters the project description in plain language.
> 2. The system extracts the required skills and levels.
> 3. The system returns internal candidates for each role, with evidence and availability.
> 4. At least one result is **not obvious**: a person whose job title does not suggest the skill, for example a finance analyst with forecasting experience from a past project.
> 5. The system shows the gap that remains and recommends train, move, or hire for it.
> 6. The lead sees the result: how many roles are filled internally and how many still need an external hire.

## 6. Data

Starter data: [`sample-data/human-capital-exchange/`](../sample-data/human-capital-exchange/). It contains fictional employees and projects.

You may add synthetic employees, CVs and project histories. Use a public skills taxonomy if its licence allows it, or build a small one.

You must not use data about real people.

## 7. Constraints

This track handles data about people. These rules are part of the score.

- **Evidence for every skill.** A skill with no source is a guess. Show the source.
- **No protected attributes.** Recommendations must not use gender, age, religion, caste, disability, or proxies for them.
- **Recommend, do not decide.** The system suggests. A human approves every assignment.
- **Employee visibility.** An employee can see their own profile and correct it.
- **No surveillance.** Do not infer skills from private messages or from activity monitoring.

## 8. Success metrics

Choose at least one and show the number in your demo.

| Metric | How to measure in a hackathon |
|--------|-------------------------------|
| **Extraction accuracy** | Hand-label skills in 20 CVs. Compare with the system output (precision and recall). |
| **Match quality** | For 10 projects, have a person rank candidates. Compare with the system's top 3. |
| **Internal fill rate** | Percentage of roles in test projects that the system can fill internally. |
| **Hidden talent rate** | Percentage of recommended people whose job title does not contain the skill. |

## 9. Business model

Enterprise HR technology. Your pitch must answer:

- Who buys it: HR, a business unit, or the CEO? Who uses it daily?
- Pricing: per employee per month, or per company tier?
- What does a company save? Estimate the cost of one external hire avoided.
- Where does the data come from on day one? Name the integrations needed (HRMS, project tools, code hosts).
- Why do employees keep their profile current?

## 10. Common traps

- **A CV parser with a search box.** Extraction is one step. The product is the match and the gap analysis.
- **Trusting self-reported skill levels.** Weight evidence higher than claims.
- **Ignoring availability.** The best person is no use if they are booked for six months.
- **Exact-match only.** If the system finds only people who already list the skill, it finds no hidden talent.
- **Treating people as rows.** A product that feels like surveillance will not be adopted. Show the employee's side.
