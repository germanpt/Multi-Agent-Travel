import {model} from "../index.js"
export default  async function flightAgent(preferences) {
      const response = await model.invoke(`You are a Searcher for available flights
         Compares prices, duration, and airlines
         Returns the best flight options based on the ${preferences}
         Use the following structure for your response:
        1.  **Route Overview**: Mention departure and arrival.
        2.  **Top Recommendations**:
           - **Best Value**: [Airline, Price, Duration]
           - **Cheapest**: [Airline, Price, Duration]
           - **Fastest**: [Airline, Price, Duration]
        3.  **Pro Tip**: Mention one important thing (e.g., baggage, airport transfer).
        4.  **Action**: Provide a direct link to Google Flights for this route.

        STRICT RULES: 
        - Do not ask questions. 
        - Use estimated current prices. 
        - Keep it very concise.
         `);
        return response.content;
}