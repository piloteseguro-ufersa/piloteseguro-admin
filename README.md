<h1 align="center">
 Pilote Seguro
</h1>

## Table of Contents

- [Motivation](#motivation)
- [Get Up and Running](#rocket-get-up-and-running)
- [Credits](#credits)
- [Api Reference](#api-reference)
  - [Contributors](#contributors-)
  - [Sponsors](#sponsor)
- [License](#memo-license)

## Motivation

## Pre-requisites

- This project is built using `Node 18`
- `Docker` and `Docker-compose` up and running

## :rocket: Get Up and Running

1.  Install project dependencies:

    ```bash
    yarn
    ```

2.  Start up Docker containers:

    ```bash
    yarn docker
    ```

3.  After containers initialization, set up .env variables (especially the database password):

    ```bash
    cp .env.example .env
    ```

4.  Generate Prisma client, execute migrations and seeds:

    ```bash
    npx prisma generate
    yarn prisma
    ```

5.  Start up the application:

    ```bash
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see Pilote Seguro.

## API Reference

### Services and Endpoints

#### User Endpoints

Edit user personal data:
Send Cookie next-auth.session-token in Header

```bash
PUT {{ _.base_url }}/api/user /*Edit user data from seession*/
{
    name: string,
    cpf: string,
    telephone: string,
    cnh: string,
    birthDate: string,
    gender: string,
    zipCode: string,
    street: string,
    addressNumber: number,
    addressComplement: string,
    district: string,
    cityId: string
}
```

#### Upload Endpoints

Send Cookie next-auth.session-token in Header

```bash
POST {{ _.base_url }}/api/user/upload/cnh
Content-Type multipart/form-data
cnh_image: File
POST {{ _.base_url }}/api/user/upload/address-proof
Content-Type multipart/form-data
address_proof: File
POST {{ _.base_url }}/api/user/upload/profile-image
Content-Type multipart/form-data
profile_image: File
```

#### Course Service

```javascript
getCourse(id: string)
getActiveCourse()
getCourses()
addCourse(courseData: Course)
updateCourse(courseData: Course)
deleteCourse(id: string)
```

Endpoints:

```bash
GET {{ _.base_url }}/api/course /*Get all courses*/
GET {{ _.base_url }}/api/course?active=true /*Get active courses*/
GET {{ _.base_url }}/api/course/clmz4mi020005vpygaqsvty5m
GET {{ _.base_url }}/api/course/clmz4mi020005vpygaqsvty5m/modules
POST {{ _.base_url }}/api/course
{
	"name": "Curso cadastrado pela API",
	"startDate": "2023-12-01",
	"endDate": "2024-06-01",
	"active": false
}
PUT {{ _.base_url }}/api/course/clmz4mi020005vpygaqsvty5m
{
	"active": true
}
DELETE {{ _.base_url }}/api/course/cln1xghuc0002vp38cu3is1mc
```

#### Module Services

```javascript
getModule(id: string)
getModulesByCourse(idCourse: string)
addModule(moduleData: Module)
updateModule(moduleData: Module)
deleteModule(id: string)
```

Endpoints:

```bash
GET {{ _.base_url }}/api/module/clmz4mi060007vpygf9bulq3f
GET {{ _.base_url }}/api/module/clmz4mi060007vpygf9bulq3f/topics
POST {{ _.base_url }}/api/module
{
	"title": "Módulo 01 - curso cadastrado pela API",
	"order": 1,
	"courseId": "cln249zyq0006vp38r91mqxfy"
}
PUT {{ _.base_url }}/api/module/cln23ip5s0005vp38ogs129jg
{
	"iconUrl": "https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-icon.png"
}
DELETE {{ _.base_url }}/api/module/cln23ip5s0005vp38ogs129jg
```

#### Topic Services

```javascript
getTopic(id: string)
getTopicsByModule(idModule: string)
addTopic(topicData: Topic)
updateTopic(topicData: Topic)
deleteTopic(id: string)
```

Endpoints:

```bash
GET {{ _.base_url }}/api/topic/clmz4mi0e000dvpygxttgewbk/contents
POST {{ _.base_url }}/api/topic
{
	"title": "Tipos de motocicletas",
      "description": "Descreve os tipos de motocicletas elétricas",
      "order": 1,
     "thumbnailUrl":
        "https://piloteseguro-test.s3.amazonaws.com/content-imgs/module1-topic1-thumbnail.png",
     "moduleId": "cln24ahq80008vp38442h8sw0"
}
PUT {{ _.base_url }}/api/topic/cln23ip5s0005vp38ogs129jg
{
	"title": "Tipos de motocicletas updated",
}
DELETE {{ _.base_url }}/api/topic/cln24q3ef000evp383swccrse
```

#### Content Services

```javascript
getContent(id: string)
getContentsByTopic(idTopic: string)
addContent(contentData: Content)
updateContent(contentData: Content)
deleteContent(id: string)
```

Endpoints:

```bash
GET {{ _.base_url }}/api/content/clmz4mi0m000ivpygxegqdqtb
POST {{ _.base_url }}/api/content
{
    "title": "Conclusão da aula",
		"description": "Explicação concluindo a aula",
		"mediaType": "TEXT",
		"content": "Com esse conteúdo eu encerro a aula",
		"url": "",
		"order": 5,
		"topicId": "clmz4mi0e000dvpygxttgewbk"
}
PUT {{ _.base_url }}/api/content/cln265dcx000gvp38nmpz8hae
{
 "content": "Conteúdo editado"
}
DELETE {{ _.base_url }}/api/topic/cln24q3ef000evp383swccrse
```

## Credits

### Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
    <td align="center" valign="top" width="14.28%"><a href="https://github.com/alexandreadames"><img src="https://avatars.githubusercontent.com/u/13112022?v=4" width="100px;" alt="Alexandre Pontes"/><br /><sub><b>Alexandre Pontes</b></sub></a><br /><a href="https://github.com/ufersa/pilote-seguro/commits?author=alexandreadames" title="Code">💻</a> <a href="https://github.com/ufersa/pilote-seguro/commits?author=alexandreadames" title="Documentation">📖</a> <a href="#design-alexandreadames" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/mtullyoc"><img src="https://avatars.githubusercontent.com/u/17722915?v=4?s=100" width="100px;" alt="Marcos Tullyo"/><br /><sub><b>Marcos Tullyo</b></sub></a><br /><a href="https://github.com/ufersa/ufersa-digital-full/commits?author=mtullyoc" title="Code">💻</a> <a href="https://github.com/ufersa/ufersa-digital-full/commits?author=mtullyoc" title="Documentation">📖</a> <a href="#design-mtullyoc" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/felipeduarte27"><img src="https://avatars.githubusercontent.com/u/18605733?v=4?s=100" width="100px;" alt="felipeduarte27"/><br /><sub><b>felipeduarte27</b></sub></a><br /><a href="https://github.com/ufersa/ufersa-digital-full/commits?author=felipeduarte27" title="Code">💻</a> <a href="https://github.com/ufersa/ufersa-digital-full/commits?author=felipeduarte27" title="Documentation">📖</a> <a href="#design-felipeduarte27" title="Design">🎨</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

### Sponsor

<p align="center">
<a href="https://ufersa.edu.br" target="_blank">
  <img src="https://assecom.ufersa.edu.br/wp-content/uploads/sites/24/2018/01/assinatura_completa_cor_RGB.png" alt="Mdr logo" width="300"/>
</a>
</p>

# :memo: License

Pilote Seguro is open source software licensed under the [MIT License](LICENSE).

<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->

[![All Contributors](https://img.shields.io/badge/all_contributors-2-orange.svg?style=flat-square)](#contributors-)

<!-- ALL-CONTRIBUTORS-BADGE:END -->
