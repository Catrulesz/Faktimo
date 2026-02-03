from app import create_app   # tutaj importujemy instancję FLaska z pliku app/__init__ 
app = create_app()

if __name__ == '__main__':
    app.run(debug=True)




