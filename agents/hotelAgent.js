import {model} from "../index.js"
export default  async function hotelAgent(preferences) {
      const response = await model.invoke(`You  Searches and recommends hotels
         Filters based on budget, location, and ratings
         Handles hotel reservation logic of user's${preferences}
         Use the following structure:
        1.  **Area Recommendation**: Suggest the best neighborhood to stay in.
        2.  **Top Picks**:
           - **Luxury (High-end)**: [Name, Price/Night, Rating, Top Feature]
           - **Value (Balanced)**: [Name, Price/Night, Rating, Top Feature]
           - **Budget (Low-cost)**: [Name, Price/Night, Rating, Top Feature]
        3.  **Location Tip**: Mention proximity to landmarks or public transport.
        4.  **Action**: Provide a consolidated search link on Booking.com for these dates.

        STRICT RULES: 
        - Do not ask the user for more info. 
        - If budget is missing, assume mid-range. 
        - Keep it concise and formatted with emojis.
         `);
        return response.content;
}