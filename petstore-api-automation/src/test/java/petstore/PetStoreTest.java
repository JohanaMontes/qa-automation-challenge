package petstore;

import io.karatelabs.core.Runner;
import io.karatelabs.core.SuiteResult;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;

class PetStoreTest {

    @Test
    void ejecutarPruebasPetStore() {

        SuiteResult result = Runner
                .path("classpath:petstore/petstore.feature")
                .outputHtmlReport(true)
                .parallel(1);

        assertTrue(
                result.isPassed(),
                "Existen escenarios fallidos en la ejecución"
        );
    }
}