Backend będzie działał na architekturze REST API.


models - definicje tabel z bazy
services - logika biznesowa
routes - endpointy API
utils - funkcje dodatkowe, np. walidacja


run.py - tym plikiem uruchamiamy serwer
app/config.py - tutaj będzie połączenie z bazą
app/__init__.py - tutaj Flask ładuje konfigurację i inicjalizuje bazę





PRZEPŁYW DANYCH NA PRZYKŁADZIE LOGOWANIA

1. Wpisujemy login i hasło na stronie
2. Frontend wysyła POST do backendu na endpoint /login
3. Endpoint przekazuje dane do serwisu, do funkcji logowania
4. Ta funkcja wykorzystuje model User, i za pomocą SQLAlchemy szuka
   uzytkownika w bazie




JAK URUCHOMIĆ SERWER U SIEBIE (do testów)

  Lokalne środowisko :

	1. Klonujemy repozytorium z githuba do siebie
	2. Uruchamiamy CMD, wchodzimy do katalogu projektu
	3. wpisujemy : python -m venv venv (po tym poleceniu powinien utworzyć się katalog venv)
	4. potem : venv\Scripts\activate (powinien zrobić się przedrostek (venv) )
	5. potem : pip install -r requirements.txt

  Uruchomienie serwera :

  (za kazdym razem przy uruchamianiu musi być aktywowany venv)

	python run.py



