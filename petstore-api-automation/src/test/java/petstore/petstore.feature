Feature: Gestión de mascotas en PetStore

  Background:
    * url baseUrl
    * def testData = read('classpath:petstore/test-data.json')
    * def petId = java.lang.System.currentTimeMillis()

  Scenario: Añadir una mascota a la tienda

    * def newPet =
    """
    {
      "id": "#(petId)",
      "category": "#(testData.pet.category)",
      "name": "#(testData.pet.name)",
      "photoUrls": "#(testData.pet.photoUrls)",
      "tags": "#(testData.pet.tags)",
      "status": "#(testData.pet.initialStatus)"
    }
    """

    Given path 'pet'
    And request newPet
    When method post
    Then status 200

    And match response.id == petId
    And match response.name == testData.pet.name
    And match response.status == testData.pet.initialStatus
    And match response.category == testData.pet.category
    And match response.photoUrls == testData.pet.photoUrls

        # 2. Consultar la mascota creada por ID

    Given path 'pet', petId
    When method get
    Then status 200

    And match response.id == petId
    And match response.name == testData.pet.name
    And match response.status == testData.pet.initialStatus

      # 3. Actualizar el nombre y el estado de la mascota

    * def petToUpdate = response
    * set petToUpdate.name = testData.pet.updatedName
    * set petToUpdate.status = testData.pet.updatedStatus

    Given path 'pet'
    And request petToUpdate
    When method put
    Then status 200

    And match response.id == petId
    And match response.name == testData.pet.updatedName
    And match response.status == testData.pet.updatedStatus


    # 4. Consultar la mascota modificada por estado

    Given path 'pet', 'findByStatus'
    And param status = testData.pet.updatedStatus
    When method get
    Then status 200

    And match response == '#array'

    # Imprimir el response completo recibido por la API
    * print 'Response completo:', response

    # Filtrar el arreglo por el ID único de la mascota creada
    * def modifiedPet = karate.filter(response, function(pet){ return pet.id == petId })

    # Imprimir únicamente la mascota encontrada
    * print 'Mascota filtrada:', modifiedPet

    And match modifiedPet == '#[1]'
    And match modifiedPet[0].id == petId
    And match modifiedPet[0].name == testData.pet.updatedName
    And match modifiedPet[0].status == testData.pet.updatedStatus
```

```
