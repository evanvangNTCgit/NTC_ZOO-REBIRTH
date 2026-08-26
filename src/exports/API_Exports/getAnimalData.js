/**
 * Gets animal data from the backend. ASYNCHRONOUS
 */
export const getAnimalData = async () => {
    try {
        const reponse = await fetch(`/animals`);

        if(reponse.ok){
            console.log('Animal data retrieved!');
            const data = await reponse.json();
            return data;
        }
    }
    catch (err) {
        console.log(`Failed to get animal data ${err}`);
    }
}