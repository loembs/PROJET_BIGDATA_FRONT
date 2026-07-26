# Mobile Money Fraud Detection Frontend

## Architecture

- Frontend Angular : interface de validation de transaction Mobile Money
- Backend Django : API REST pour la vérification de fraude
- Modèle ML : service Python chargé de préparer les données et d'appeler le modèle Random Forest

## Démarrage

1. Installer les dépendances Angular : `npm install`
2. Installer les dépendances Django : `pip install -r backend/requirements.txt`
3. Lancer le frontend : `npm start`
4. Lancer le backend : `python backend/manage.py runserver 0.0.0.0:8000`

## API

POST /api/fraud/check/

Exemple de payload :

```json
{
  "type": "CASH_OUT",
  "amount": 45000,
  "oldbalanceOrg": 50000,
  "newbalanceOrig": 5000
}
```
