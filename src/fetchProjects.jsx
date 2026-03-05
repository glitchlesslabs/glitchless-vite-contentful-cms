import { createClient } from 'contentful';

const client = createClient({
  space: 'zfeqpmuvzn1q',
  environment: 'master',
  accessToken: 'UyjVHjjLxF2S40wQ_tqUlMEC5R32M39yFN-CdcQVP4k',
});

client
  .getEntries({
    content_type: 'projects',
  })
  .then((response) => console.log(response));
