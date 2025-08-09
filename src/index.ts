import dotenv from 'dotenv'
import {getPublications, publicationToMarkdown} from "./Publications";

dotenv.config({
    path: '../.env'
})

const main = async () => {
    try {
        const publications = await getPublications();
        for (const publication of publications.results) {
            await publicationToMarkdown(publication);
        }
    } catch (error) {
        console.error('Error fetching publications:', error);
    }
}

main()
