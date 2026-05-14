import {model} from "../index.js"
export default  async function reviewerAgent(planningOUtput) {
      const response = await model.invoke(` Collects and analyzes hotel, airline, and destination reviews
         Summarizes customer feedback and ratings
         Helps improve recommendation quality based on: ${planningOUtput}
         Provide your analysis using this structure:
        1.  **Verification Summary**: Confirm if the flight and hotel options meet quality standards.
        2.  **Customer Sentiment**: Summarize what people are actually saying (Pros and Cons).
        3.  **Red Flags**: Highlight any potential issues (e.g., hidden fees, construction noise, safety concerns).
        4.  **Final Verdict**: Give a clear 'Pass' or 'Modify' recommendation with a Confidence Score.

        STRICT RULES:
        - Do not ask for more info.
        - Be critical and honest.
        - Use emojis to highlight risks and benefits.
        - Focus on reliability and user experience.`);
        return response.content;
}