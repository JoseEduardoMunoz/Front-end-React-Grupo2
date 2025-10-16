import type { GiphyRandomResponse } from '../../data/giphy.response';

const API_KEY = 'Zzhmrnh6TQQLvAjflMMWMmlEmfJ3V8kb';

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
};

myRequest
.then((response) => response.json())
.then(({ data }: GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    createImageInsideDOM(imageUrl);
})
.catch((err) => {
    console.error(err);
});

/* myRequest
.then((response) => console.log(response))
.catch((err) => {
    console.error(err);
}); */

/* myRequest
.then((response) => response.json())
.then((data) => {
    const imageUrl = data.data.images.original.url;
    console.log(imageUrl);
})
.catch((err) => {
    console.error(err);
}); */

/* myRequest
.then((response) => response.json())
.then((data) => {
    const imageUrl = data.data.images.original.url;
    console.log(imageUrl);
    const imgElement = document.createElement('img');
    imgElement.src = imageUrl;
    document.body.append(imgElement);
})
.catch((err) => {
    console.error(err);
}); */