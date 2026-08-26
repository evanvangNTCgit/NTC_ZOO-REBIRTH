/**
 * Posts animal data to the backend. ASYNCHRONOUS
 * @param {*} animalData to post/update to.
 */
export const postAnimalData = async (animalData) => {
    try {
        const reponse = await fetch(`/animals`, {
            method: 'POST',
            body: JSON.stringify(animalData)
        });

        if(reponse.ok){
            console.log('Animal data posted');
            return;
        }
    }
    catch (err) {
        console.log(`Failed to post/update new animal data ${err}`);
    }
}