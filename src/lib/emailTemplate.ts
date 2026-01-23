


export function generateEmailTemplate(email: string,): string {
  return `
    < p > Hi ${email}, </>
      < p > Thanks for contacting me! I received your message and will reply soon.</>
        < p > Feel free to explore my portfolio or connect with me on LinkedIn or GitHub.</>
          < br />
          <p>Best, <br/>Satnam</p >
          <p>
          <a href="https://github.com/Satnammeena2004" > Github </a> |
            < a href = "https://linkedin.com/in/yourprofile" > LinkedIn </>
              </p>
                `

}