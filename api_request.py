import requests
URL = "https://ghibliapi.vercel.app/films"
HEADERS = {"user-agent": "problem-set-8-student"}
TARGET_TITLE = "Castle in the Sky"

def main():
    try:
        response = requests.get(URL, headers=HEADERS, timeout=10)
    except requests.exceptions.RequestException as error:
        print(f"Request failed: {error}")
        return

    print(f"Status: {response.status_code}")
    print(f"Content-Type: {response.headers.get('Content-Type')}")
    print()

    if response.status_code != 200:
        print("Error: the server returned an unsuccessful status code.")
        return

    try:
        films = response.json()
    except ValueError:
        print("Error: could not parse the response as JSON.")
        return
    
    for film in films:
        if film.get("title") == TARGET_TITLE:
            print("Movie found!")
            print()
            print(f"Title: {film['title']}")
            print(f"Director: {film['director']}")
            break
    else:
        print("Movie not found.")

    print()
    print(f"Total films: {len(films)}")

if __name__ == "__main__":
    main()