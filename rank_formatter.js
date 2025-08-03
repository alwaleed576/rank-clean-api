const express = require('express');
const fetch = require('node-fetch');
const app = express();

async function fetchRank(tag) {
    const url = `https://api.henrikdev.xyz/valorant/v1/mmr/ap/April/${tag}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

app.get('/', async (req, res) => {
    try {
        let data = await fetchRank('26TH');

        if (data.status !== 200) {
            data = await fetchRank('26th');
        }

        if (data.status === 200 && data.data && data.data.currenttierpatched) {
            const rank = data.data.currenttierpatched;
            res.send(`Current Valorant Rank: ${rank}`);
        } else {
            res.send('Could not fetch rank (profile may be private or inactive).');
        }
    } catch (err) {
        res.send('Error fetching rank.');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Rank formatter with fallback live on port ${PORT}`));
