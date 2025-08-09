import {Client} from '@notionhq/client';
import {NotionConverter} from 'notion-to-md';
import {
    DatabaseObjectResponse,
    PageObjectResponse, PartialDatabaseObjectResponse,
    PartialPageObjectResponse,
    QueryDatabaseResponse
} from "@notionhq/client/build/src/api-endpoints";


type NotionObjectResponse =
    DatabaseObjectResponse
    | PageObjectResponse
    | PartialDatabaseObjectResponse
    | PartialPageObjectResponse
    | QueryDatabaseResponse;

const getNotionClient = () => new Client({
    auth: process.env.NOTION_API_KEY
});

const getPublications = async () =>
    getNotionClient().databases.query(
        {
            database_id: process.env.NOTION_DATABASE_ID,
            filter: {
                property: 'Publish',
                formula: {
                    checkbox: {
                        equals: true
                    }
                }
            }
        }
    )


const publicationToMarkdown = async (publication: NotionObjectResponse) => {
    try {
        const newPublication = publication as DatabaseObjectResponse;
        const n2m = new NotionConverter(getNotionClient());
        // @ts-ignore To update here to use a more specific type
        const articleId = newPublication.properties['Article link']["title"][0]["mention"]["page"]["id"];
        const result = await n2m.convert(articleId);
        // FIXME Library returns content in Markdown format who is not rendered like in the Notion page
        console.log('--- Markdown Output ---');
        console.log(result.content);
    } catch (error) {
        console.error('Conversion failed:', error);
    }
}

export {
    getPublications,
    publicationToMarkdown
};
