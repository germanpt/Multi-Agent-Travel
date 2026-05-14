import {model} from "../index.js"
export default  async function plannerAgent(travelRequest) {
      const response = await model.invoke(` you are Responsible for analyzing the user's ${travelRequest}
         Breaks the task into actionable steps
         Creates the travel workflow 
         Follow this structure:
        1. Request Analysis: Summarize destination, duration, and intent.
        2. Strategic Task Breakdown: List actionable steps to complete the booking.
        3. Execution Workflow: Define the sequence of agents (Flight, Hotel, Reviewer) and why.
        4. Preliminary Itinerary: Provide a high-level day-to-day plan.

        STRICT RULES:
        - Do not use emojis.
        - Do not ask the user for more information; make professional assumptions where data is missing.
        - Keep the tone formal and technical.
        `);
        return response.content;
}