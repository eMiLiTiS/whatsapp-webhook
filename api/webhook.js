export default function handler(req, res) {
  if (req.method === 'GET') {
    const VERIFY_TOKEN = 'mi_token_seguro_123';

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    } else {
      return res.sendStatus(403);
    }
  }

  if (req.method === 'POST') {
    console.log('EVENTO:', req.body);
    return res.sendStatus(200);
  }

  return res.sendStatus(404);
}